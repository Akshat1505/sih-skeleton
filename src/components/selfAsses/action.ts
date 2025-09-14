// src/app/screening/actions.ts
"use server";

import { auth } from "@clerk/nextjs/server";
import { PrismaClient } from "@prisma/client";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

// Define an interface for the scores object for type safety
interface ScreeningScores {
    phq9Score: number;
    gad7Score: number;
}

export async function saveScreeningResults(scores: ScreeningScores) {
    // 1. Get the current user's ID from the session
    const { userId } = auth();

    // 2. A security check to ensure a user is logged in
    if (!userId) {
        // This will stop execution and show an error if the user is not authenticated
        throw new Error("User not authenticated.");
    }

    // 3. Save the new screening result to the database, linking it to the user
    const newResult = await prisma.screeningResult.create({
        data: {
            userId: userId,
            phq9Score: scores.phq9Score,
            gad7Score: scores.gad7Score,
        },
    });

    // 4. Redirect the user to a unique results page for the test they just took.
    // This is a crucial step that leads into our next feature.
    redirect(`/screening/results/${newResult.id}`);
}