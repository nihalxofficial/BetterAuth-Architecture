"use client";
import {Eye, EyeSlash} from "@gravity-ui/icons";

import { authClient } from "@/app/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, InputGroup, Label, TextField } from "@heroui/react";
import { toast } from "react-toastify";
import { useState } from "react";


const SignInPage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const userData = Object.fromEntries(formData.entries())
        const { data, error } = await authClient.signIn.email({
            email: userData.email,
            password: userData.password,
            // rememberMe: true,
            callbackURL: "/",
        })
        console.log(data, error);
        if (error) {
            toast.error("Error Signing In! " + error.message)
        }
        if (data) {
            toast.success("Sign In Successful!")
        }

    };
    return (
        <div className="flex justify-center items-center h-screen">
            <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
                <h2 className="text-xl font-bold">Enter Login Credentials</h2>
                <TextField
                    isRequired
                    name="email"
                    type="email"
                >
                    <Label>Email</Label>
                    <Input placeholder="john@example.com" />
                    <FieldError />
                </TextField>
                <TextField className="w-full" name="password" isRequired>
                    
                    <Label>Password</Label>
                    <InputGroup>
                        <InputGroup.Input
                            className="w-full"
                            type={isVisible ? "text" : "password"}
                            // name="password"
                            // value={isVisible ? "87$2h.3diua" : "••••••••"}
                            placeholder="Enter your password"
                        />
                        <InputGroup.Suffix className="pr-0">
                            <Button
                                isIconOnly
                                aria-label={isVisible ? "Hide password" : "Show password"}
                                size="sm"
                                variant="ghost"
                                onPress={() => setIsVisible(!isVisible)}
                            >
                                {isVisible ? <Eye className="size-4" /> : <EyeSlash className="size-4" />}
                            </Button>
                        </InputGroup.Suffix>
                    </InputGroup>
                </TextField>
                <div className="flex gap-2">
                    <Button type="submit">
                        <Check />
                        Submit
                    </Button>
                    <Button type="reset" variant="secondary">
                        Reset
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default SignInPage;