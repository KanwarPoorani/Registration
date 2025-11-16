"use client"
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#6720a1]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Link
          href="/"
          className="text-white flex items-center justify-center gap-2 mb-6 hover:underline"
        >
          ← Back to Home
        </Link>

        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 bg-yellow-400 rounded-lg rotate-45"></div>
        </div>

        <h1 className="text-3xl font-bold text-center text-yellow-400">Welcome Back</h1>
        <p className="text-center text-purple-200 mb-6">
          Log in to your Task Hive account
        </p>

        <Card className="backdrop-blur-md bg-white/10 border-white/20 shadow-xl rounded-2xl">
          <CardContent className="p-6">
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

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" className="border-white/50" />
                <Label htmlFor="remember" className="text-white text-sm">Remember me</Label>
              </div>
              <Link href="forgot-password" className="text-yellow-300 text-sm hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold hover:cursor-pointer transform transition-transform duration-200 hover:scale-105">
              Log In
            </Button>

            <p className="text-center text-white mt-4 text-sm">
              Don’t have an account?{" "}
              <Link href="/signup" className="text-yellow-300 font-semibold hover:underline ">
                Create Account
              </Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
