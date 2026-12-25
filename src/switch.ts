import { EdrProviderWrapper } from "hardhat/internal/hardhat-network/provider/provider";

export class Switch {
  public edrProvider: EdrProviderWrapper;
  public verboseEnabled: boolean;

  constructor(edrProvider: EdrProviderWrapper) {
    this.edrProvider = edrProvider;
    this.verboseEnabled = false;
  }

  public async enable() {
    this.verboseEnabled = true;
    // @ts-ignore
    await this.edrProvider._setVerboseTracing(true);
  }

  public async disable() {
    this.verboseEnabled = false;
    // @ts-ignore
    await this.edrProvider._setVerboseTracing(false);
  }
}
