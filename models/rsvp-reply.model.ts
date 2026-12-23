import mongoose, { type HydratedDocument, type Model } from "mongoose";

export type RsvpReplyData = {
  invitationId: mongoose.Types.ObjectId;
  name: string;
  attending: "yes" | "no";
  guestCount: number;
  invitedAs: string;
  createdAt: Date;
  updatedAt: Date;
};

export type RsvpReplyDocument = HydratedDocument<RsvpReplyData>;

const rsvpReplySchema = new mongoose.Schema<RsvpReplyData>(
  {
    invitationId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
      ref: "Invitation",
    },
    name: { type: String, required: true, trim: true },
    attending: {
      type: String,
      enum: ["yes", "no"],
      required: true,
    },
    guestCount: { type: Number, required: true, min: 0 },
    invitedAs: { type: String, required: true, default: "", trim: true },
  },
  { timestamps: true }
);

rsvpReplySchema.index({ invitationId: 1, createdAt: -1 });

const RsvpReplyModel =
  (mongoose.models.RsvpReply as Model<RsvpReplyData> | undefined) ||
  mongoose.model<RsvpReplyData>("RsvpReply", rsvpReplySchema);

export default RsvpReplyModel;
