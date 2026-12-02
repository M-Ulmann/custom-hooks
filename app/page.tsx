"use client"

import useConfirm from "@/hooks/useConfirm";
import useToggle from "@/hooks/useToggle";
import { Check, Eye, EyeOff, X } from "lucide-react";
import clsx from "clsx";

export default function Home() {

  const {value: passwordValue, toggle: passwordToggle} = useToggle();

  const {password, confirmText, inputValue, passwordCheck, charactersCheck, symbolCheck, numberCheck, strength} = useConfirm();

  return (
    <>
      <div className="flex flex-col gap-5 p-5">
        <p className="text-2xl">
            Type down a password
        </p>
        <div className="flex flex-row gap-5 items-center">
          <input type={passwordValue ? "text" : "password"} 
            className="text-2xl p-2 w-100 h-10 rounded-full outline-1 outline-black focus:outline-2"
            value={password}
            onChange={(event) => {
              inputValue(event);
            }}
          />
          <button
            className="p-3 rounded-full cursor-pointer outline-1 outline-black hover:bg-green-200"
            type="button"
            onClick={() => {
              passwordToggle();
            }}
          >
            {
              passwordValue ? <EyeOff size={25}/> : <Eye size={25}/>
            }
          </button>

          <p className={clsx("text-xl font-bold",
            strength === "Bad" ? "text-red-700" :
              strength === "Minimum" ? "text-orange-500" :
                strength === "Great" ? "text-green-500" :
                  strength === "Perfect" && "text-green-700"
          )}>
            {
              strength
            }
          </p>
        </div>

        <div className="flex flex-col gap-3 text-xl">
          <p>
            Must have:
          </p>
          <p className="flex gap-5 items-center">
            8 characters {charactersCheck() ? <Check color="green" /> : <X color="red" />}
          </p>
          <p className="flex gap-5 items-center">
            1 number {numberCheck() ? <Check color="green" /> : <X color="red" />}
          </p>
          <p className="flex gap-5 items-center">
            1 symbol {symbolCheck() ? <Check color="green" /> : <X color="red" />}
          </p>
        </div>

        <button className=" self-start text-xl cursor-pointer outline-2 outline-black w-50 h-15 rounded-md hover:outline-none hover:text-white hover:bg-gray-600 active:opacity-70"
          type="button"
          onClick={() => {
            passwordCheck();
          }}
        >
          {
            confirmText
          }
        </button>
      </div>

    </>
  );
}
