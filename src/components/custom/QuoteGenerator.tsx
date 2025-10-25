'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const quotes = [
  "The only way to do great work is t o love what you do. - Steve Jobs",
  "Innovation distinguishes between a leader and a follower. - Steve Jobs",
  "Your time is limited, so don’t waste it living someone else’s life. - Steve Jobs",
  "Strive not to be a success, but rather to be of value. - Albert Einstein",
  "The mind is everything. What you think you become. - Buddha",
];

export function QuoteGenerator() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const getNewQuote = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };

  return (
    <div className="mt-8 text-center">
      <p className="mb-4">{quote}</p>
      <Button onClick={getNewQuote}>New Quote</Button>
    </div>
  );
}
