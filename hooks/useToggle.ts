"use client"
import { useState } from "react";

export default function useToggle(){
  const [value, setValue] = useState<boolean>(false);
  
  function toggle(){
    setValue(!value);
  }

  function setTrue(){
    setValue(true);
  }

  function setFalse(){
    setValue(false)
  }

  return {value, toggle, setFalse, setTrue}

}