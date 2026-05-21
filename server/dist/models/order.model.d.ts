import mongoose from "mongoose";
export declare const OrderModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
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
    totalPrice?: number | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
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
    totalPrice?: number | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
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
    totalPrice?: number | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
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
    totalPrice?: number | null;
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
    totalPrice?: number | null;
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
    totalPrice?: number | null;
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
        totalPrice?: number | null;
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
        totalPrice?: number | null;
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
    totalPrice?: number | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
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
    totalPrice?: number | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=order.model.d.ts.map