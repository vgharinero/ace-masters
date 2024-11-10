import { authConfig } from '@ace/firebase/config';
import { NextApiRequest, NextApiResponse } from 'next';
import { getApiRequestTokens } from 'next-firebase-auth-edge/lib/next/tokens';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const tokens = await getApiRequestTokens(req, {
    apiKey: authConfig.apiKey,
    cookieName: authConfig.cookieName,
    cookieSignatureKeys: authConfig.cookieSignatureKeys,
    serviceAccount: authConfig.serviceAccount,
  });

  return res.status(200).json({ tokens });
};

export default handler;
