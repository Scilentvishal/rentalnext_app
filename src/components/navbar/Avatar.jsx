"use client"

const { default: Image } = require("next/image")

const Avatar = () => {
  return (
    <Image
    className="rounded-full"
    height={30}
    width={30}
    alt="avatar"
    src="/icons/avatar.png"
    />
  )
}

export default Avatar