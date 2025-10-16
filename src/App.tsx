import { Aptos, AptosConfig, Bool, Network } from '@aptos-labs/ts-sdk';
import './App.css'
import { WalletSelector } from "@aptos-labs/wallet-adapter-ant-design";
import { useWallet } from '@aptos-labs/wallet-adapter-react';
function App() {
  const { signAndSubmitTransaction } = useWallet();
  return (
    <>
      <div>
        <WalletSelector />

        <button className="btn" onClick={async ()=>{
          console.log(await signAndSubmitTransaction({
            data: {
              function: "0xf55f75436165f29e4510c1fa7456059e74a40fafb70239bd64ae01fc3ff8a8d3::args_test::test_bool",
              functionArguments: [new Bool(false)]
            }
          }))

        }}>Button</button>
      </div>
    </>
  )
}

export default App
