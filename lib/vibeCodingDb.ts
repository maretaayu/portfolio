/**
 * Firestore access for the 1-on-1 vibe coding program. It uses the program's own Firebase
 * project (the same data as the earlier standalone site), kept apart from the blog's project.
 * Import this file dynamically so Firebase only loads on the pages that need it.
 *
 * These web config values are public identifiers; access is controlled by Firestore rules.
 */
import { getApps, initializeApp } from "firebase/app";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  getFirestore,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  where,
} from "firebase/firestore";
import { startOfSlot } from "./vibeCodingSchedule";

const APP_NAME = "vibe-coding";

const app =
  getApps().find((existing) => existing.name === APP_NAME) ??
  initializeApp(
    {
      apiKey: "AIzaSyADMk_JZcOVdGDnb3VxoP0fPvgTcOaUtD8",
      authDomain: "on1-vibe-coding.firebaseapp.com",
      projectId: "on1-vibe-coding",
      storageBucket: "on1-vibe-coding.firebasestorage.app",
      messagingSenderId: "606558676512",
      appId: "1:606558676512:web:9807c2b7fd7141730c7e45",
    },
    APP_NAME
  );

const db = getFirestore(app);

export type PlanId = "fast-track" | "pro" | "intensive";

/** A slot document. One exists only once a session is booked or a date is closed. */
export type Slot = {
  id: string;
  booked: boolean;
  start: Date;
};

export function subscribeSlots(onChange: (slots: Slot[]) => void, onError: () => void) {
  return onSnapshot(
    collection(db, "slots"),
    (snapshot) => {
      const slots = snapshot.docs.map((document) => {
        const data = document.data();
        return {
          id: document.id,
          booked: data.booked === true,
          start: data.datetime?.toDate?.() ?? new Date(data.datetime),
        };
      });
      onChange(slots);
    },
    (error) => {
      console.error("Could not load slots", error);
      onError();
    }
  );
}

export class BookingError extends Error {
  constructor(public reason: "free-limit" | "taken") {
    super(reason);
  }
}

export type Booking = {
  name: string;
  email: string;
  wa: string;
  tier: PlanId;
  goal: string;
  slotIds: string[];
};

/** Locks the chosen slots and records the booking in one transaction. */
export async function createBooking(booking: Booking) {
  if (booking.tier === "fast-track") {
    const previous = await getDocs(
      query(collection(db, "bookings"), where("email", "==", booking.email), where("tier", "==", "fast-track"))
    );
    if (previous.docs.some((document) => document.data().paymentStatus !== "Rejected")) {
      throw new BookingError("free-limit");
    }
  }

  await runTransaction(db, async (transaction) => {
    const references = booking.slotIds.map((id) => doc(db, "slots", id));
    const snapshots = await Promise.all(references.map((reference) => transaction.get(reference)));
    if (snapshots.some((snapshot) => snapshot.data()?.booked)) {
      throw new BookingError("taken");
    }

    // The first booking of a date creates its document; the Firestore rules must allow that.
    references.forEach((reference) =>
      transaction.set(
        reference,
        { type: "long", datetime: Timestamp.fromDate(startOfSlot(reference.id)), booked: true },
        { merge: true }
      )
    );
    transaction.set(doc(collection(db, "bookings")), {
      ...booking,
      bookedAt: serverTimestamp(),
      paymentStatus: booking.tier === "fast-track" ? "Confirmed (Free)" : "Awaiting Payment",
    });
  });
}

export type Review = {
  name: string;
  role: string;
  plan: string;
  message: string;
  privateFeedback: string;
};

/** New reviews wait for approval before they are shown anywhere. */
export async function submitReview(review: Review) {
  await addDoc(collection(db, "testimonials"), {
    ...review,
    role: review.role || "Student",
    createdAt: serverTimestamp(),
    approved: false,
  });
}
