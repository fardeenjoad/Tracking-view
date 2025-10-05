import mongoose, { Document, Schema } from 'mongoose';

export interface IInventoryItem extends Document {
  name: string;
  quantity: number;
  unit: string;
  price: number;
  addedBy: mongoose.Types.ObjectId;
  lowStockThreshold?: number;
  createdAt: Date;
  updatedAt: Date;
}

const InventorySchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  addedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lowStockThreshold: {
    type: Number,
    default: 10
  }
}, {
  timestamps: true
});

// Index for search optimization
InventorySchema.index({ name: 'text', unit: 'text' });

export default mongoose.model<IInventoryItem>('Inventory', InventorySchema);