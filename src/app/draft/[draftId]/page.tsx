"use client";

import React, { useEffect, useState } from "react";
import ProductPage from "@/components/productPage/ProductPage";
import { useParams, useRouter } from "next/navigation";
import { Box, Typography } from "@/components/ui-elements";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import api from "@/services/api";
import { IProductPage } from "@/interface/iIVideoTemplate";
import { useAuth } from "@/components/authentication/AuthContext";

export default function DraftDetailPage() {
  const params = useParams();
  const draftId = params?.draftId as string;

  const userInfo = useSelector((state: RootState) => state.actions.userInfo);
  const userId = userInfo?.user?.uid;
  const router = useRouter();
  const { user, userLoading } = useAuth();

  const [templateData, setTemplateData] = useState<IProductPage | null>(null);
  const [draftData, setDraftData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDraftAndTemplate() {
      if (!draftId || !userId) {
        if (draftId && !userId) return; // Wait for auth
        setIsLoading(false);
        return;
      }

      const key = `videoDraft:${userId}:${draftId}`;
      let raw = null;

      try {
        const res = await api.getDraftDetail({ draft_id: draftId });
        if (res && res.success) {
          const content = res.data?.content || res.content;
          if (content != null) {
            raw = typeof content === "string" ? content : JSON.stringify(content);
          }
        }
      } catch (err) {
        // console.error("Failed to load draft from server:", err);
      }

      if (raw) {
        try {
          const draft = JSON.parse(raw);
          setDraftData(draft);

          const slug = draft.stringId || draft.string_id;

          if (slug) {
            // Fetch template data using the slug
            const res = await api.getTemplate({ slug });
            if (res.success) {
              setTemplateData(res);
            } else {
              setError(res.msg || "Failed to load template data");
            }
          } else {
            setError("Template ID missing in draft");
          }
        } catch (e) {
          // console.error("Error loading draft:", e);
          setError("Invalid draft data");
        }
      } else {
        setError("Draft not found");
      }
      setIsLoading(false);
    }

    loadDraftAndTemplate();
  }, [draftId, userId]);

  useEffect(() => {
    if (!userLoading && !user && draftId) {
      router.replace("/");
    }
  }, [userLoading, user, draftId, router]);

  if (isLoading) {
    return (
      <Box className="min-h-screen flex items-center justify-center">
        <Typography variant="p">Loading Draft Editor...</Typography>
      </Box>
    );
  }

  if (error || !templateData) {
    return (
      <Box className="min-h-screen flex items-center justify-center flex-col gap-4 p-8">
        <Typography variant="p" className="text-red-500 font-bold text-xl text-center">
          {error || "Draft Not Found"}
        </Typography>
        <Typography variant="p" className="text-gray-400 text-center">
          Please check if you are logged in with the correct account.
        </Typography>
      </Box>
    );
  }

  return (
    <ProductPage
      templatePage={templateData}
      id={templateData.data.string_id}
      draftId={draftId}
      draftData={draftData}
      isLoggedIn={!!userInfo?.user}
      userId={userId}
      isTouchDevice={false}
    />
  );
}
