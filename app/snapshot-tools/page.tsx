"use client";
import { useState } from 'react';
import { createPublicClient, http, getContract, parseAbi } from 'viem';

const RPC_URL = 'https://robinhood-mainnet.g.alchemy.com/v2/eLLNV7kNfCO6mwmN1m67z';
const NFT_API_KEY = 'eLLNV7kNfCO6mwmN1m67z';
const client = createPublicClient({ transport: http(RPC_URL) });

const ABI = parseAbi([
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function totalSupply() view returns (uint256)',
  'function tokenURI(uint256 tokenId) view returns (string)'
]);

export default function SnapshotTools() {
  const [contract, setContract] = useState('');
  const [loading, setLoading] = useState(false);
  const [collection, setCollection] = useState<any>(null);
  const [holders, setHolders] = useState<{wallet: string, balance: number}[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSnapshot = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setCollection(null);
    setHolders([]);

    try {
      const nftContract = getContract({ address: contract as `0x${string}`, abi: ABI, client });
      const [name, symbol, supply] = await Promise.all([
        nftContract.read.name(),
        nftContract.read.symbol(),
        nftContract.read.totalSupply()
      ]);

      let image = '';
      try {
        const uri = await nftContract.read.tokenURI([1n]);
        let metadata;
        
        if (uri.startsWith('data:application/json;base64,')) {
          metadata = JSON.parse(atob(uri.split(',')[1]));
        } else if (uri.startsWith('data:application/json,')) {
          metadata = JSON.parse(decodeURIComponent(uri.split(',')[1]));
        } else {
          const response = await fetch(uri.replace('ipfs://', 'https://ipfs.io/ipfs/'));
          metadata = await response.json();
        }
        
        const rawImg = metadata.image || metadata.image_data || '';
        if (rawImg.startsWith('data:')) {
          image = rawImg;
        } else {
          image = rawImg.replace('ipfs://', 'https://ipfs.io/ipfs/');
        }
      } catch (e) {
        console.warn('Metadata resolution failed');
      }

      const alchemyUrl = `https://robinhood-mainnet.g.alchemy.com/nft/v3/${NFT_API_KEY}/getOwnersForContract?contractAddress=${contract}&withTokenBalances=true`;
      const alchemyRes = await fetch(alchemyUrl);
      const alchemyData = await alchemyRes.json();

      const holderList = alchemyData.owners.map((owner: any) => ({
        wallet: owner.ownerAddress,
        balance: owner.tokenBalances?.length || 0
      })).sort((a: any, b: any) => b.balance - a.balance);

      setHolders(holderList);
      setCollection({ name, symbol, totalSupply: Number(supply), image });

    } catch (err) {
      setErrorMsg('SNAPSHOT FAILED: ENSURE CONTRACT ADDRESS IS VALID.');
    } finally {
      setLoading(false);
    }
  };

  const exportCSV = () => {
    const fileName = `${collection.name.toLowerCase().replace(/\s+/g, '_')}_holders.csv`;
    const csvContent = "data:text/csv;charset=utf-8," + holders.map(h => h.wallet).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center mt-12 mb-20">
      <div className="w-full max-w-4xl pixel-card p-8 relative overflow-hidden">
        <form onSubmit={handleSnapshot} className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Enter Contract Address..."
            value={contract}
            onChange={(e) => setContract(e.target.value)}
            className="flex-1 bg-black/50 border border-[#333] p-4 text-xl text-white font-mono"
          />
          <button type="submit" disabled={loading} className="bg-[#d4f90b] text-black px-8 py-4 font-bold uppercase hover:bg-white disabled:opacity-50">
            {loading ? 'READING...' : 'RUN SNAPSHOT'}
          </button>
        </form>

        {errorMsg && <p className="text-red-500 font-mono mb-4 text-sm">{errorMsg}</p>}

        {collection && (
          <div className="animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row gap-8 mb-8 border-b border-[#333] pb-8">
              <div className="w-48 h-48 border border-[#333] p-1 bg-black shrink-0">
                {collection.image ? (
                  <img src={collection.image} alt="NFT" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">NO IMAGE</div>
                )}
              </div>
              <div className="flex flex-col justify-center gap-2">
                <h2 className="text-3xl text-white uppercase">{collection.name}</h2>
                <p className="text-[#d4f90b] font-mono">{collection.symbol}</p>
                <div className="grid grid-cols-2 gap-4 mt-4 font-mono text-gray-400">
                  <div>SUPPLY: <span className="text-white">{collection.totalSupply}</span></div>
                  <div>HOLDERS: <span className="text-white">{holders.length}</span></div>
                </div>
              </div>
            </div>

            <div className="border border-[#333] bg-black/80">
              <div className="flex justify-between items-center p-4 border-b border-[#333]">
                <div className="font-bold text-[#d4f90b] uppercase">Holder Registry</div>
                <button onClick={exportCSV} className="text-xs bg-[#222] hover:bg-[#d4f90b] hover:text-black px-3 py-2 uppercase font-bold transition-all">
                  Export CSV
                </button>
              </div>
              <div className="max-h-[500px] overflow-y-auto">
                {holders.map((h, i) => (
                  <div key={i} className="grid grid-cols-2 p-4 border-b border-[#222] font-mono text-gray-300">
                    <div className="truncate text-[#d4f90b]">{h.wallet}</div>
                    <div className="text-right">{h.balance} Tokens</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}