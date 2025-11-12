# Picasso Mint - NFT Profile Picture Minter

This is a simple dApp that allows users to upload an image, turn it into an NFT, and mint it to their wallet.

## Tech Stack

- **Smart Contract**: Solidity + Hardhat
- **Frontend**: Next.js + Wagmi + RainbowKit
- **Image Storage**: IPFS (via Pinata)
- **Blockchain Interaction**: Ethers.js (abstracted by Wagmi)

## Getting Started

Follow these steps to get the project running locally.

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [MetaMask](https://metamask.io/) browser extension

### 2. Install Dependencies

Install the necessary project dependencies.

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root of the project by copying the example file.

```bash
cp .env.local.example .env.local
```

You need to get an IPFS pinning service JWT (JSON Web Token) to upload images. We are using Pinata.

1.  Go to [Pinata.cloud](https://www.pinata.cloud/) and sign up for an account.
2.  Navigate to the **API Keys** section.
3.  Click **New Key**, give it `Pinning` permissions, and create the key.
4.  You will be shown a **JWT**. Copy this value.

Now, open your `.env.local` file and paste the JWT.

```
# .env.local

# Pinata API Key (JWT) for IPFS upload
# Example: PINATA_JWT="eyJhbGciOiJI..."
PINATA_JWT="YOUR_PINATA_JWT_HERE"

# The address of your deployed NFTMinter contract.
# This is output after running the deploy script.
# Example: NEXT_PUBLIC_CONTRACT_ADDRESS="0x5FbDB2315678afecb367f032d93F642f64180aa3"
NEXT_PUBLIC_CONTRACT_ADDRESS=""
```

**Important**: The `NEXT_PUBLIC_CONTRACT_ADDRESS` will be filled in after you deploy the smart contract in the next steps.

### 4. Run a Local Blockchain

Start a local Hardhat blockchain node in a separate terminal window. This will also provide you with several test accounts funded with ETH.

```bash
npx hardhat node
```

Take one of the private keys from the terminal output and [import it into MetaMask](https://support.metamask.io/hc/en-us/articles/360015489331-How-to-import-an-account). Make sure your MetaMask network is set to **Localhost 8545**.

### 5. Deploy the Smart Contract

In another terminal window, deploy the `NFTMinter` contract to your local Hardhat network.

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

The script will output the address of the deployed contract. Copy this address.

```
NFTMinter deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

Now, paste this address into your `.env.local` file for `NEXT_PUBLIC_CONTRACT_ADDRESS`.

### 6. Run the Frontend

Start the Next.js development server.

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser to use the dApp.

### How to Use the App

1.  **Connect Wallet**: Click the "Connect Wallet" button and approve the connection in MetaMask.
2.  **Upload Image**: Drag and drop a PNG or JPG file, or click to select one. You will see a preview of your image.
3.  **Mint NFT**: Click "Mint as NFT".
    - The image will first be uploaded to IPFS.
    - A MetaMask transaction will pop up. Confirm it to mint the NFT.
4.  **Success**: Once the transaction is confirmed, you will see a success message with a link to the transaction on a local block explorer (if available).
