import { useState, useEffect } from "react";
import { ChangeEvent } from "react";

export default function useConfirm(){
  const [password, setPassword] = useState<string>("");
  const [confirmText, setConfirmText] = useState<string>("Confirm password");

  useEffect(() => {

    const timer = setTimeout(() => {
      setConfirmText("Confirm password");
    }, 1500);

    return () => {
      clearTimeout(timer);
    }

  }, [confirmText]);

  function passwordCheck(){
    if(password.length >= 8 && /\d/.test(password) && /[!@#$%^&*+-]/.test(password)){
      setConfirmText("Passed!");
    }
    else{
      setConfirmText("Try again!");
    }
  }

  function inputValue(event: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    setPassword(event.target.value);
  }

  return {password, confirmText, inputValue, passwordCheck}
}