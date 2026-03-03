"use client"

import RecoverPasswordForm from "./RecoverPasswordForm";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";

import { useState } from "react";
import { Dispatch, SetStateAction } from "react";

export interface AuthFormProps{ 
    setTypeSelected: Dispatch<SetStateAction<"sign-up" | "sign-in" | "recover-password">>;
}

interface AuthModalProps {
    type: 'sign-up' | 'sign-in' | 'recover-password'
}

const AuthForm = ({ type }: AuthModalProps) => {

    const [typeSelected, setTypeSelected] = useState<'sign-up' | 'sign-in' | 'recover-password'>(type);

    return (
        
        <div className="mx-auto bg-background shadow-xl max-w-lg border dark:border-white/50 border-black/50 lg:p-6 mt-10 px-3 sm:px-0" style={{ borderRadius: 20 }}>
            {typeSelected === 'sign-in' && (<SignInForm setTypeSelected={setTypeSelected} />)}
            {typeSelected === 'sign-up' && (<SignUpForm setTypeSelected={setTypeSelected} />)}
            {typeSelected === 'recover-password' && (<RecoverPasswordForm setTypeSelected={setTypeSelected} />)}
        </div>
    );
}

export default AuthForm;