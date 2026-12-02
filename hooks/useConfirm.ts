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
    if(minimumRequirement()){
      setConfirmText("Passed!");
    }
    else{
      setConfirmText("Try again!");
    }
  }

  function minimumRequirement(){
    return charactersCheck() && numberCheck() && symbolCheck();
  }

  function inputValue(event: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    setPassword(event.target.value);
  }

  function charactersCheck(){
    return password.length >= 8;
  }

  function numberCheck(){
    return /\d/.test(password);
  }

  function symbolCheck(){
    return /[!@#$%^&*+-]/.test(password);
  }


  let strength;  

  if(minimumRequirement() && 
  password.length > 15 && 
  ((password.match(/\d/g)?.length ?? 0) >= 3 && 
  ((password.match(/[!@#$%^&*+-]/g) ?? []).length) >= 3)){
    strength = "Perfect";
  }
  else if(minimumRequirement() && 
  password.length > 15 && 
  ((password.match(/\d/g)?.length ?? 0) >= 3 || 
  ((password.match(/[!@#$%^&*+-]/g) ?? []).length) >= 3)){
    strength = "Great";
  }
  else if(minimumRequirement()){
    strength = "Minimum";
  }
  else{
    strength = "Bad";
  }

  return {password, confirmText, inputValue, passwordCheck, charactersCheck, numberCheck, symbolCheck, strength}
}