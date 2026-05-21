import mongoose, { Model } from "mongoose";
export interface iFood {
    foodName: string;
    foodPrice: number;
    foodImage: string | null;
    quantity: number;
    category: mongoose.Types.ObjectId;
    ingredients: string[];
}
export declare const FoodSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    foodName: string;
    foodPrice: number;
    quantity: number;
    ingredients: string[];
    category: mongoose.Types.ObjectId;
    foodImage?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    foodName: string;
    foodPrice: number;
    quantity: number;
    ingredients: string[];
    category: mongoose.Types.ObjectId;
    foodImage?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: true;
}>> & Omit<{
    foodName: string;
    foodPrice: number;
    quantity: number;
    ingredients: string[];
    category: mongoose.Types.ObjectId;
    foodImage?: string | null;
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
        foodName: string;
        foodPrice: number;
        quantity: number;
        ingredients: string[];
        category: mongoose.Types.ObjectId;
        foodImage?: string | null;
    } & mongoose.DefaultTimestampProps, {
        id: string;
    }, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
        timestamps: true;
    }>> & Omit<{
        foodName: string;
        foodPrice: number;
        quantity: number;
        ingredients: string[];
        category: mongoose.Types.ObjectId;
        foodImage?: string | null;
    } & mongoose.DefaultTimestampProps & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, {
    foodName: string;
    foodPrice: number;
    quantity: number;
    ingredients: string[];
    category: mongoose.Types.ObjectId;
    foodImage?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export declare const FoodModel: Model<iFood>;
//# sourceMappingURL=food.model.d.ts.map