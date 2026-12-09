"use client";
import Navbar from "@/components/Navbar";
import type { User } from "./types/User";
import { useState } from "react";

export default function Home() {
  const [successMessage, setSuccessMessage] = useState("");
  return (
    <main>
      <form
        className="mx-auto flex w-full max-w-md flex-col gap-4 p-4"
        onSubmit={(event) => {
          event.preventDefault();
          const values = new FormData(event.currentTarget);
          const email = values.get("email");
          if (typeof email !== "string" || !email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
          }
          const password = values.get("password");
          if (typeof password !== "string" || password.length < 8) {
            alert("Password must be at least 8 characters long.");
            return;
          }
          const name = values.get("name");
          if (typeof name !== "string" || name.trim() === "") {
            alert("Please enter a valid name.");
            return;
          }
          const newUser: User = {
            user_id: crypto.randomUUID(),
            name: name,
            email: email,
            password: password,
            events_attended: [],
          };
          event.currentTarget.reset();
          setSuccessMessage(`Form submitted for ${newUser.name}.`);
        }}
      >
        <p role="status">{successMessage}</p>
        <div className="flex flex-col gap-1">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="rounded-md border border-slate-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-blue-600"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="rounded-md border border-slate-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-blue-600"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            minLength={8}
            required
            className="rounded-md border border-slate-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-blue-600"
          />
        </div>
        <button type="submit" className="rounded-md bg-blue-600 px-3 py-2 text-white hover:bg-blue-700">
          Create account
        </button>
      </form>
      <Navbar />
      <h1>Home</h1>
    </main>
  );
}
