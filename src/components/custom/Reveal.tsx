"use client"
import React from "react";
import { motion } from "framer-motion";

export const Reveal = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className={className}>
        {children}
    </motion.div>
);
