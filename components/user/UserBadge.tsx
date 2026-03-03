"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { AvatarBadge } from "./AvatarBadge";
import { getImageUrl } from "@/lib/utils";

const UserBadge = () => {
  const { user } = useAuth();
  return user ? (
    <Link href={"/profile"}>
      <AvatarBadge name={user.name}  avatar_url={getImageUrl(user.avatar_url) || ""}/>
    </Link>
  ) : (
    ""
  );
};

export default UserBadge;
