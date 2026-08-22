# NFT Gallery Viewer

A web3 dApp that displays all NFTs owned by any Ethereum wallet, either by connecting MetaMask or entering an address manually. Built by Joel Odum.

## Live Demo

🔗 [nft-gallery-viewer.vercel.app](https://nft-gallery-viewer.vercel.app) 

## Features

- Connect a MetaMask wallet to view its NFTs
- Or enter any Ethereum address manually (with address validation)
- Displays NFT image, name, and collection name in a responsive grid
- Handles wallets with no NFTs, invalid addresses, and failed fetches gracefully

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [ethers.js](https://docs.ethers.org/) for wallet connection and address validation
- [Alchemy SDK](https://docs.alchemy.com/reference/alchemy-sdk-quickstart) for fetching NFT data
- [Tailwind CSS](https://tailwindcss.com/) for styling
- Ethereum Mainnet
- Deployed on [Vercel](https://vercel.com/)

## Running Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/joelgreyhat1/nft-gallery-viewer.git
   cd nft-gallery-viewer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory and add your Alchemy mainnet API key:
   ```
   NEXT_PUBLIC_ALCHEMY_MAINNET_KEY=your_alchemy_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Requirements to Use

- [MetaMask](https://metamask.io/) browser extension (only needed for the "Connect Wallet" option — manual address input works without it)
- An Ethereum mainnet address that holds NFTs, to see results in the gallery

## Possible Warning Flags
Ignore warnings when trying to connect to Metamask wallet. 

## Dependencies

| Package | Purpose |
|---|---|
| next | React framework (App Router) |
| react / react-dom | UI library |
| ethers | Wallet connection & address validation |
| alchemy-sdk | Fetching NFT ownership data |
| tailwindcss | Styling |

## Notes

- This project reads real Ethereum mainnet data — no test tokens involved, only live NFT metadata.
- NFT images and metadata are fetched and cached via Alchemy's NFT API rather than being read directly from contract calls, for speed and reliability.
- Don't have NFTs to test with? Try a known public wallet address to see the gallery populate.

## License

MIT