import * as PaytmChecksum from 'paytmchecksum';

export function generatePaytmChecksum(params: Record<string, any>, key: string) {
  return PaytmChecksum.generateSignature(params, key);
}

export function verifyPaytmChecksum(params: Record<string, any>, key: string, checksum: string) {
  return PaytmChecksum.verifySignature(params, key, checksum);
}
