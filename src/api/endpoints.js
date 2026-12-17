import {

  signUp,

} from "./api";
import { RequestHandler } from "./handleRequest";

export const signUp = async (data) => {
  return RequestHandler(signUp(data));
};




