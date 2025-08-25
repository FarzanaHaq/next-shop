import { NextResponse } from "next/server";
import { dbConnect } from "../../../lib/mongo";
import { Product } from "../../../model/product-model";

export const GET = async (request) => {
  await dbConnect();

  try {
    const products = await Product.find();
    return new NextResponse(JSON.stringify(products), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    return new NextResponse(
      JSON.stringify({
        message: "Error fetching products",
        error: err.message,
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
};
