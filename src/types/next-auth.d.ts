import "next-auth";
import "next-auth/jwt";
import "@auth/core/types";

declare module "@auth/core/types" {
  interface User {
    username?: string;
  }

  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      username: string;
    };
  }
}

declare module "next-auth" {
  interface User {
    username?: string;
  }

  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      username: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    username?: string;
  }
}
