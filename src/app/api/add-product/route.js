import { Product } from "../../../model/product-model";
import { dbConnect } from "../../../lib/mongo";
import { NextResponse } from "next/server";

export const POST = async (request) => {
  const { name, description, price, image, quantity } = await request.json();

  console.log("this is route", name, description, price, image, quantity);

  await dbConnect();

  const newProduct = {
    name,
    description,
    price,
    quantity,
    image,
  };

  try {
    await Product.create(newProduct);
  } catch (err) {
    return new NextResponse(error.message, {
      status: 500,
    });
  }

  return new NextResponse("User has been created", {
    status: 201,
  });
};
