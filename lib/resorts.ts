import { readFile } from "node:fs/promises";
import path from "node:path";

export type ResortProcedure = {
  name: string;
  duration: string;
  category: string;
};

export type ResortRoom = {
  name: string;
  area: string;
  capacity: string;
  price: string;
};

export type ResortDoctor = {
  name: string;
  specialty: string;
  experience: string;
};

export type ResortScheduleSlot = {
  time: string;
  activity: string;
};

export type ResortReview = {
  author: string;
  city: string;
  stay: string;
  rating: string;
  text: string;
};

export type Resort = {
  id: string;
  name: string;
  region: string;
  location: string;
  type: string;
  rating: string;
  price: string;
  description: string;
  image: string;
  accent: string;
  coordinates: { x: number; y: number };
  profiles: string[];
  procedures: ResortProcedure[];
  rooms: ResortRoom[];
  nutrition: { type: string; details: string };
  doctors: ResortDoctor[];
  schedule: ResortScheduleSlot[];
  reviews: ResortReview[];
};

const getTag = (source: string, tag: string) =>
  source.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`))?.[1]?.trim() ??
  "";

const getAttr = (attrs: string, name: string) =>
  attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1]?.trim() ?? "";

export async function getResorts(): Promise<Resort[]> {
  const xml = await readFile(
    path.join(process.cwd(), "public/data/resorts.xml"),
    "utf8",
  );

  return [...xml.matchAll(/<resort id="([^"]+)">([\s\S]*?)<\/resort>/g)].map(
    ([, id, body]) => {
      const coordAttrs = body.match(/<coordinates\s+([^>]*?)\/>/)?.[1] ?? "";
      const nutritionBlock = getTag(body, "nutrition");

      return {
        id,
        name: getTag(body, "name"),
        region: getTag(body, "region"),
        location: getTag(body, "location"),
        type: getTag(body, "type"),
        rating: getTag(body, "rating"),
        price: getTag(body, "price"),
        description: getTag(body, "description"),
        image: getTag(body, "image"),
        accent: getTag(body, "accent"),
        coordinates: {
          x: Number(getAttr(coordAttrs, "x")) || 0,
          y: Number(getAttr(coordAttrs, "y")) || 0,
        },
        profiles: [
          ...getTag(body, "profiles").matchAll(
            /<profile>([\s\S]*?)<\/profile>/g,
          ),
        ].map(([, val]) => val.trim()),
        procedures: [
          ...getTag(body, "procedures").matchAll(
            /<procedure\s+([^>]*)>([\s\S]*?)<\/procedure>/g,
          ),
        ].map(([, attrs, val]) => ({
          name: val.trim(),
          duration: getAttr(attrs, "duration"),
          category: getAttr(attrs, "category"),
        })),
        rooms: [
          ...getTag(body, "rooms").matchAll(
            /<room\s+([^>]*)>([\s\S]*?)<\/room>/g,
          ),
        ].map(([, attrs, val]) => ({
          name: val.trim(),
          area: getAttr(attrs, "area"),
          capacity: getAttr(attrs, "capacity"),
          price: getAttr(attrs, "price"),
        })),
        nutrition: {
          type: getTag(nutritionBlock, "type"),
          details: getTag(nutritionBlock, "details"),
        },
        doctors: [
          ...getTag(body, "doctors").matchAll(
            /<doctor\s+([^>]*)>([\s\S]*?)<\/doctor>/g,
          ),
        ].map(([, attrs, val]) => ({
          name: val.trim(),
          specialty: getAttr(attrs, "specialty"),
          experience: getAttr(attrs, "experience"),
        })),
        schedule: [
          ...getTag(body, "schedule").matchAll(
            /<slot\s+([^>]*)>([\s\S]*?)<\/slot>/g,
          ),
        ].map(([, attrs, val]) => ({
          time: getAttr(attrs, "time"),
          activity: val.trim(),
        })),
        reviews: [
          ...getTag(body, "reviews").matchAll(
            /<review\s+([^>]*)>([\s\S]*?)<\/review>/g,
          ),
        ].map(([, attrs, val]) => ({
          author: getAttr(attrs, "author"),
          city: getAttr(attrs, "city"),
          stay: getAttr(attrs, "stay"),
          rating: getAttr(attrs, "rating"),
          text: val.trim(),
        })),
      };
    },
  );
}
