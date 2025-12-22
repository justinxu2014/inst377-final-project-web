import { useState } from "react";
import { getCodeFromUrl } from "../functions/spotify";

const useGetCode = () => {
  const [code, setCode] = useState(getCodeFromUrl());
  return [code, setCode];
};
export default useGetCode;
