"use client";

import { useState } from "react";
import ConnectButton from "@/components/ConnectButton";
import AddressInput from "@/components/AddressInput";
import NftGrid from "@/components/NftGrid";

export default function Home() {
  const [address, setAddress] = useState(null);

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">NFT Gallery Viewer Built By Joel Chukwuebuka Odum</h1>
      <p className="text-gray-500 mb-8">View NFTs owned by any Ethereum wallet</p>

      {!address ? (
        <div className="flex flex-col items-center gap-6 w-full max-w-md">
          <ConnectButton onConnect={setAddress} />
          <div className="text-gray-400 text-sm">— or —</div>
          <AddressInput onSubmit={setAddress} />
        </div>
      ) : (
        <>
          <p className="font-mono text-sm text-gray-500 mb-4 break-all">{address}</p>
          <button
            onClick={() => setAddress(null)}
            className="text-sm text-indigo-600 hover:underline mb-4"
          >
            ← Try a different address
          </button>
          <NftGrid address={address} />
        </>
      )}
    </main>
  );
}