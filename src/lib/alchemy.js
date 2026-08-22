import { Alchemy, Network } from "alchemy-sdk";

const settings = {
  apiKey: process.env.NEXT_PUBLIC_ALCHEMY_MAINNET_KEY,
  network: Network.ETH_MAINNET,
};

const alchemy = new Alchemy(settings);

export async function fetchNfts(address) {
  const response = await alchemy.nft.getNftsForOwner(address);
  return response.ownedNfts;
}