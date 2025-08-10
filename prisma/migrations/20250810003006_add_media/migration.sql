-- CreateTable
CREATE TABLE "public"."Video" (
    "id" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "externalId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "durationSec" INTEGER NOT NULL,
    "language" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Video_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Topic" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."VideoTopic" (
    "videoId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,

    CONSTRAINT "VideoTopic_pkey" PRIMARY KEY ("videoId","topicId")
);

-- CreateTable
CREATE TABLE "public"."PrescriptionRule" (
    "id" TEXT NOT NULL,
    "topicCode" TEXT NOT NULL,
    "thresholdLte" INTEGER,
    "thresholdGte" INTEGER,
    "priority" INTEGER NOT NULL DEFAULT 0,
    "limitPerReport" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PrescriptionRule_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Video_provider_externalId_key" ON "public"."Video"("provider", "externalId");

-- CreateIndex
CREATE UNIQUE INDEX "Topic_code_key" ON "public"."Topic"("code");

-- CreateIndex
CREATE INDEX "PrescriptionRule_topicCode_idx" ON "public"."PrescriptionRule"("topicCode");

-- AddForeignKey
ALTER TABLE "public"."VideoTopic" ADD CONSTRAINT "VideoTopic_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "public"."Video"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VideoTopic" ADD CONSTRAINT "VideoTopic_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "public"."Topic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PrescriptionRule" ADD CONSTRAINT "PrescriptionRule_topicCode_fkey" FOREIGN KEY ("topicCode") REFERENCES "public"."Topic"("code") ON DELETE RESTRICT ON UPDATE CASCADE;
