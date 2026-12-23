import mongoose, { type HydratedDocument, type Model } from "mongoose";

import type { InvitationCore } from "@/templates/types/invitation";

export type InvitationStatus = "draft" | "published";

export type InvitationData = {
  userId: number;
  templateSlug: string;
  slug?: string;
  status: InvitationStatus;
  content: InvitationCore;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type InvitationDocument = HydratedDocument<InvitationData>;

const invitationSchema = new mongoose.Schema<InvitationData>(
  {
    userId: { type: Number, required: true, index: true },
    templateSlug: { type: String, required: true, trim: true },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true,
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      required: true,
      default: "draft",
    },
    content: { type: mongoose.Schema.Types.Mixed, required: true },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

invitationSchema.index({ userId: 1, status: 1, updatedAt: -1 });

const InvitationModel =
  (mongoose.models.Invitation as Model<InvitationData> | undefined) ||
  mongoose.model<InvitationData>("Invitation", invitationSchema);

export default InvitationModel;
