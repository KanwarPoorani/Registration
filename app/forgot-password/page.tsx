"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#6720a1]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back to Login */}
        <Link
          href="/login"
          className="text-white flex items-center justify-center gap-2 mb-6 hover:underline"
        >
          ← Back to Login
        </Link>

        {/* Logo Hexagon */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 bg-yellow-400 rounded-lg rotate-45"></div>
        </div>

        <h1 className="text-3xl font-bold text-center text-yellow-400">Reset Password</h1>
        <p className="text-center text-purple-200 mb-6">
          Enter your new password and confirm it
        </p>

        <Card className="backdrop-blur-md bg-white/10 border-white/20 shadow-xl rounded-2xl">
          <CardContent className="p-6">

            {/* New Password */}
            <div className="mb-4">
              <Label className="text-white">New Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-purple-200" />
                <Input
                  type="password"
                  placeholder="Enter new password"
                  className="pl-10 bg-white/20 border-white/20 text-white placeholder-purple-200"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-4">
              <Label className="text-white">Confirm Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-purple-200" />
                <Input
                  type="password"
                  placeholder="Confirm new password"
                  className="pl-10 bg-white/20 border-white/20 text-white placeholder-purple-200"
                />
              </div>
            </div>

            <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold hover:cursor-pointer transform transition-transform duration-200 hover:scale-105">
              Reset Password
            </Button>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
