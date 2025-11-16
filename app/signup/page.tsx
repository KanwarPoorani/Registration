"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Mail, Lock, User } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#6720a1]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back to Home */}
        <Link
          href="/"
          className="text-white flex items-center justify-center gap-2 mb-2 p-4 hover:underline"
        >
          ← Back to Home
        </Link>

        {/* Logo Hexagon */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 bg-yellow-400 rounded-lg rotate-45"></div>
        </div>

        {/* Welcome Text */}
        <h1 className="text-3xl font-bold text-center text-yellow-400">Join the Hive</h1>
        <p className="text-center text-purple-200 mb-6">
          Fill in the details to create your Task Hive account
        </p>

        {/* Signup Card */}
        <Card className="backdrop-blur-md bg-white/10 border-white/20 shadow-xl rounded-2xl">
          <CardContent className="p-5">

            {/* Full Name */}
            <div className="mb-4">
              <Label className="text-white">Full Name</Label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-3 h-4 w-4 text-purple-200" />
                <Input
                  type="text"
                  placeholder="Your Full Name"
                  className="pl-10 bg-white/20 border-white/20 text-white placeholder-purple-200"
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <Label className="text-white">Email Address</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-purple-200" />
                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="pl-10 bg-white/20 border-white/20 text-white placeholder-purple-200"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <Label className="text-white">Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-purple-200" />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  className="pl-10 bg-white/20 border-white/20 text-white placeholder-purple-200"
                />
              </div>
            </div>

            {/* Confrim Password */}
            <div className="mb-4">
              <Label className="text-white"> Confrim Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-purple-200" />
                <Input
                  type="password"
                  placeholder="Confrim your password"
                  className="pl-10 bg-white/20 border-white/20 text-white placeholder-purple-200"
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-center mb-4">
              <Checkbox id="terms" className="border-white/50" />
              <Label htmlFor="terms" className="text-white text-sm ml-2">
                I agree to the{" "}
                <a href="/terms" className="text-yellow-400 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="text-yellow-400 hover:underline">
                  Privacy Policy
                </a>
              </Label>
            </div>


            {/* Signup Button */}
            <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold hover:cursor-pointer transform transition-transform duration-200 hover:scale-105">
              Create Account
            </Button>

            {/* Already have account */}
            <p className="text-center text-white mt-4 text-sm">
              Already have an account?{" "}
              <Link href="/login" className="text-yellow-300 font-semibold hover:underline">
                Log In
              </Link>
            </p>

          </CardContent>
        </Card>

      </motion.div>
    </div>
  );
}
