import mongoose, { Document, Schema } from 'mongoose';

export interface IInventoryItem extends Document {
  name: string;
  quantity: number;
  unit: string;
  price: number;
  lowStockThreshold?: number;
  addedBy: string;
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
    type: String, 
    required: [true, 'User ID is required']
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