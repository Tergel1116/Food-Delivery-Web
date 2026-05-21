import mongoose from "mongoose";
interface FoodOrderItem {
    foodId: mongoose.Types.ObjectId;
    quantity: number;
}
interface IOrder extends Document {
    user: mongoose.Types.ObjectId;
    foods: {
        food: mongoose.Types.ObjectId;
    }[];
    totalPrice: number;
    address: string;
    status: string;
    foodOrderItems: FoodOrderItem[];
}
export declare const OrderSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    address: string;
    status: "Pending" | "Processing" | "Delivered" | "Cancelled";
    user: mongoose.Types.ObjectId;
    foods: mongoose.Types.DocumentArray<{
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, {}, {}> & {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }>;
    totalPrice: number;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    address: string;
    status: "Pending" | "Processing" | "Delivered" | "Cancelled";
    user: mongoose.Types.ObjectId;
    foods: mongoose.Types.DocumentArray<{
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, {}, {}> & {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }>;
    totalPrice: number;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: true;
}>> & Omit<{
    address: string;
    status: "Pending" | "Processing" | "Delivered" | "Cancelled";
    user: mongoose.Types.ObjectId;
    foods: mongoose.Types.DocumentArray<{
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, {}, {}> & {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }>;
    totalPrice: number;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    [path: string]: mongoose.SchemaDefinitionProperty<undefined, any, any>;
} | {
    [x: string]: mongoose.SchemaDefinitionProperty<any, any, mongoose.Document<unknown, {}, {
        address: string;
        status: "Pending" | "Processing" | "Delivered" | "Cancelled";
        user: mongoose.Types.ObjectId;
        foods: mongoose.Types.DocumentArray<{
            quantity: number;
            food: mongoose.Types.ObjectId;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
            quantity: number;
            food: mongoose.Types.ObjectId;
        }, {}, {}> & {
            quantity: number;
            food: mongoose.Types.ObjectId;
        }>;
        totalPrice: number;
    } & mongoose.DefaultTimestampProps, {
        id: string;
    }, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
        timestamps: true;
    }>> & Omit<{
        address: string;
        status: "Pending" | "Processing" | "Delivered" | "Cancelled";
        user: mongoose.Types.ObjectId;
        foods: mongoose.Types.DocumentArray<{
            quantity: number;
            food: mongoose.Types.ObjectId;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
            quantity: number;
            food: mongoose.Types.ObjectId;
        }, {}, {}> & {
            quantity: number;
            food: mongoose.Types.ObjectId;
        }>;
        totalPrice: number;
    } & mongoose.DefaultTimestampProps & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, {
    address: string;
    status: "Pending" | "Processing" | "Delivered" | "Cancelled";
    user: mongoose.Types.ObjectId;
    foods: mongoose.Types.DocumentArray<{
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }, {}, {}> & {
        quantity: number;
        food: mongoose.Types.ObjectId;
    }>;
    totalPrice: number;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export declare const OrderModel: mongoose.Model<IOrder, {}, {}, {}, mongoose.Document<unknown, {}, IOrder, {}, mongoose.DefaultSchemaOptions> & IOrder & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IOrder>;
export {};
//# sourceMappingURL=order.schema.d.ts.map