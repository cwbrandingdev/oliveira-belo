import "server-only";

import { FieldValue } from "firebase-admin/firestore";

import type { CreateLeadDto } from "@/dtos/lead.dto";
import { getAdminDb } from "@/lib/firebase/admin";

export type NewLead = Omit<CreateLeadDto, "website">;

export const leadRepository = {
  async create(lead: NewLead) {
    const doc = await getAdminDb()
      .collection("leads")
      .add({
        ...lead,
        status: "novo",
        createdAt: FieldValue.serverTimestamp(),
      });

    return doc.id;
  },
};
