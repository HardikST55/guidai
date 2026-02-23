import React from "react";

export default async function CoverLetter({ params }) {
  const { id } = await params;

  return <div>CoverLetter: {id}</div>;
}