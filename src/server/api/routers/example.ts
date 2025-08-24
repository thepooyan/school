import { createTRPCRouter, publicProcedure } from "../utils";
import z from "zod";

export const exampleRouter = createTRPCRouter({
  getUser: publicProcedure
    .input(z.object({name: z.string()}))
    .query(({input}) => {
      return {message: `hello ${input.name}`}
    })
});
