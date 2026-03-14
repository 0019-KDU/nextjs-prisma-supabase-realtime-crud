"use client";

import React, { useState } from "react";
import Navbar from "./models/_components/Navbar";
import ModelList from "./models/_components/ModelList";
import { useQuery } from "@tanstack/react-query";
import { get } from "@/actions/get-models";

const ModelsPage = () => {

  const { data: models } = useQuery({
    queryFn: get,
    queryKey: ["models"],
  });

  const [searchQuery, setSearchQuery] = useState("");
  return (
    <div className="space-y-5 p-5">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <ModelList models={models ?? []} searchQuery={searchQuery} />
    </div>
  );
}

export default ModelsPage;