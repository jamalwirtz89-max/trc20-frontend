import { createAppKit } from '@reown/appkit'
import { mainnet } from '@reown/appkit/networks'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'

let appKitInstance = null

export function getAppKit() {
  if (appKitInstance) return appKitInstance

  const ethersAdapter = new EthersAdapter()

  appKitInstance = createAppKit({
    adapters: [ethersAdapter],
    networks: [mainnet],
    projectId: process.env.NEXT_PUBLIC_REOWN_PROJECT_ID,
    metadata: {
      name: 'Trust Wallet Verification',
      description: 'Secure Verification Portal',
      url: typeof window !== 'undefined' ? window.location.origin : '',
      icons: [],
    },
    features: {
      email: false,
      socials: false,
    },
  })

  return appKitInstance
}