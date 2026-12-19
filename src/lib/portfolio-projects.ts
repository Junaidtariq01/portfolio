import { getMongoDatabase } from "@/lib/mongodb";
import { projects as defaultProjects } from "@/static/portfolio";
import type { projectProps } from "@/types/project";

export async function getPortfolioProjects(): Promise<projectProps[]> {
  try {
    const database = await getMongoDatabase();
    const collection = database.collection<projectProps>("projects");
    const settings = database.collection<{ _id: string }>("settings");
    const seedState = await settings.findOne({ _id: "projectsSeeded" });

    if (!seedState) {
      if ((await collection.countDocuments()) === 0) {
        await collection.insertMany(defaultProjects);
      }
      await settings.updateOne(
        { _id: "projectsSeeded" },
        { $set: { seededAt: new Date() } },
        { upsert: true }
      );
    }

    return await collection.find({}, { projection: { _id: 0 } }).sort({ id: 1 }).toArray();
  } catch {
    return defaultProjects;
  }
}
