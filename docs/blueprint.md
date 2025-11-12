# **App Name**: Picasso Mint

## Core Features:

- Connect Wallet: Enable users to connect their crypto wallet to the dApp using Wagmi and RainbowKit.
- Image Upload and Preview: Allow users to upload a PNG or JPG image and preview it before minting.
- NFT Minting: Upon clicking 'Mint as NFT,' upload the image to IPFS and call the smart contract to mint the NFT. Display the NFT hash/link upon success.
- ERC721 Smart Contract: Implement a simple ERC721 smart contract with a mintNFT(string tokenURI) function and emit a Minted event.

## Style Guidelines:

- Primary color: Vibrant blue (#29ABE2) to reflect the modern and technological aspect of NFTs.
- Background color: Light gray (#F5F5F5) for a minimal, clean interface.
- Accent color: Electric purple (#735afe) to bring contrast.
- Body and headline font: 'Inter' sans-serif font, ensuring excellent readability and a contemporary feel. 
- Centered card-style layout with clearly defined buttons for 'Connect Wallet,' 'Upload,' and 'Mint.'
- Subtle loading animations during IPFS upload and minting processes.