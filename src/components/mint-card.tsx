'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import { useDropzone } from 'react-dropzone';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import axios from 'axios';
import { Loader2, UploadCloud, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { nftMinterABI } from '@/lib/contracts';

type Status = 'idle' | 'uploading' | 'minting' | 'success' | 'error';

const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;

export function MintCard() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [ipfsHash, setIpfsHash] = useState<string>('');
  
  const { address, isConnected } = useAccount();
  const { toast } = useToast();

  const { data: hash, writeContract, isPending: isMinting } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ 
    hash, 
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setStatus('idle');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'] },
    multiple: false,
  });

  const handleMint = async () => {
    if (!file || !address) {
      toast({ title: 'Error', description: 'Please select a file and connect your wallet.', variant: 'destructive' });
      return;
    }

    setStatus('uploading');
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const res = await axios.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const { IpfsHash } = res.data;
      setIpfsHash(IpfsHash);
      const tokenURI = `ipfs://${IpfsHash}`;

      setStatus('minting');
      
      writeContract({
        address: contractAddress,
        abi: nftMinterABI,
        functionName: 'mintNFT',
        args: [address, tokenURI],
      });

    } catch (error) {
      console.error('Minting failed:', error);
      setStatus('error');
      toast({ title: 'Minting Failed', description: 'Something went wrong during the process.', variant: 'destructive' });
    }
  };

  if (!isConnected) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Connect Your Wallet</CardTitle>
          <CardDescription>To get started, please connect your wallet.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <ConnectButton />
        </CardContent>
      </Card>
    );
  }

  const isLoading = isMinting || isConfirming;
  const isButtonDisabled = !file || isLoading || isConfirmed;

  let progressValue = 0;
  if(status === 'uploading') progressValue = 33;
  if(isMinting) progressValue = 66;
  if(isConfirming) progressValue = 90;
  if(isConfirmed) progressValue = 100;
  
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create Your NFT</CardTitle>
        <CardDescription>Upload an image and mint it as a unique NFT on the blockchain.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {preview ? (
          <div className="relative aspect-square w-full rounded-md overflow-hidden border">
            <Image src={preview} alt="Image preview" fill style={{ objectFit: 'cover' }} />
          </div>
        ) : (
          <div
            {...getRootProps()}
            className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
              isDragActive ? 'border-primary bg-primary/10' : ''
            }`}
          >
            <input {...getInputProps()} />
            <UploadCloud className="w-10 h-10 text-muted-foreground mb-2" />
            <p className="mb-2 text-sm text-muted-foreground">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">PNG, JPG or JPEG</p>
          </div>
        )}

        {isLoading && (
          <div className="space-y-2">
            <Progress value={progressValue} className="w-full"/>
            <p className="text-sm text-center text-muted-foreground">
              {status === 'uploading' && 'Uploading to IPFS...'}
              {isMinting && 'Waiting for wallet confirmation...'}
              {isConfirming && 'Minting your NFT, please wait...'}
            </p>
          </div>
        )}

        {isConfirmed && (
           <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              <div>
                <p className="font-semibold text-green-800 dark:text-green-300">Minting Successful!</p>
                <a 
                  href={`http://localhost:8545/tx/${hash}`} // Note: This is a generic local explorer link format
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-green-600 dark:text-green-400 hover:underline flex items-center gap-1"
                >
                  View Transaction <ExternalLink className="w-3 h-3" />
                </a>
              </div>
           </div>
        )}

        {status === 'error' && (
           <div className="p-4 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              <p className="font-semibold text-red-800 dark:text-red-300">An error occurred. Please try again.</p>
           </div>
        )}

      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={handleMint} disabled={isButtonDisabled} className="w-full">
          {isLoading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Minting...</>
          ) : isConfirmed ? (
            <><CheckCircle className="mr-2 h-4 w-4" /> Minted!</>
          ) : (
            'Mint as NFT'
          )}
        </Button>
        {file && !isConfirmed && (
            <Button variant="outline" onClick={() => { setFile(null); setPreview(null); setStatus('idle'); }} className="w-full">
                Choose a different image
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
