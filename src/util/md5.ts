import { createHash } from "crypto"

export default (str: string) => {
  const md5 = createHash('md5')
  const result = md5.update(str).digest('hex');
  return result
}