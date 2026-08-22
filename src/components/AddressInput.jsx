"use client";

import { useState } from "react";
import { ethers } from "ethers";

export default function AddressInput({ onSubmit }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!ethers.isAddress(value)) {
      setError("That doesn't look like a valid Ethereum address.");
      return;
    }
    setError(null);
    onSubmit(value);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full max-w-md">
      <input
        type="text"
        placeholder="0x..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 font-mono text-sm"
      />
      <button
        type="submit"
        className="px-6 py-3 rounded-lg bg-gray-800 text-white font-medium hover:bg-gray-900 transition"
      >
        View NFTs
      </button>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </form>
  );
}