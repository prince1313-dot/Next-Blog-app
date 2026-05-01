import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import { ConnectDB } from "@/lib/config/db";
import BlogModel from "@/lib/models/BlogModel";
import { verifyToken } from "@/lib/auth/auth";
const fs = require('fs');

//api endpoint to get all blogs

export async function GET(request) {
  await ConnectDB();

  const blogId = request.nextUrl.searchParams.get("id");

  if (blogId) {
    const blog = await BlogModel.findById(blogId);

    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json(blog);
  }
  const blogs = await BlogModel.find({}).sort({ createdAt: -1 });
  return NextResponse.json({ blogs });

}

//API endpoint for Uploading Blogs

export async function POST(request) {
  try {
    await ConnectDB();
    const token = request.cookies.get("token")?.value;
if(!verifyToken(token)){
   return NextResponse.json({ msg: "Unauthorized" });
}

    const formData = await request.formData();
    const timestamp = Date.now();

    const image = formData.get("image");
    if (!image) {
      return NextResponse.json(
        { error: "Image is required" },
        { status: 400 }
      );
    }

    const imageBytes = await image.arrayBuffer();
    const imageBuffer = Buffer.from(imageBytes);

    const imagePath = `${process.cwd()}/public/${timestamp}_${image.name}`;
    await writeFile(imagePath, imageBuffer);

    const imageUrl = `/${timestamp}_${image.name}`;

    const blogData = {
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      author: formData.get("author"),
      image: imageUrl,
      authorImg: formData.get("authorImg"),
    };

    await BlogModel.create(blogData);

    return NextResponse.json({
      success:true,
      message: "Blog created successfully",
      blogData,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// api endpoint to delete blog 
export async function DELETE(request) {
  await ConnectDB();
  const token = request.cookies.get("token")?.value;
if(!verifyToken(token)){
   return NextResponse.json({ msg: "Unauthorized" });
}

  const id = await request.nextUrl.searchParams.get('id')  ;
  const blog = await BlogModel.findById(id);
  fs.unlink(`./public${blog.image}`, () => {});
  await BlogModel.findByIdAndDelete(id);
  return NextResponse.json({
    success:true,
    msg:" Blog Deleted "
  })
}