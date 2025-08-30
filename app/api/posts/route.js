import connectMongo from "../../../utils/connectMongo";
import PostModel from "../../../models/postModel";

export async function GET(req) {
    const query = req.nextUrl.searchParams.get('q');
    try {
        await connectMongo();
        let posts;
        if (query) {
            posts = await PostModel.find({
                $or: [
                    { title: new RegExp(query, 'i') },
                    { description: new RegExp(query, 'i') }
                ]
            });
        } else {
            posts = await PostModel.find({});
        }

        return Response.json(posts);
    } catch (error) {
        return Response.json({message: error.message});
    }
}