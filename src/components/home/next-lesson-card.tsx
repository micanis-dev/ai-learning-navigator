import { component$ } from "@builder.io/qwik";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import type { NextLesson } from "~/data/home";

export const NextLessonCard = component$<{ lesson: NextLesson; totalSteps: number }>(({ lesson, totalSteps }) => (
  <Card.Root aria-labelledby="next-lesson-title" class="flex flex-col gap-10 bg-primary p-5 text-primary-foreground">
    <p class="py-1.5 text-xs font-medium opacity-85">
      次のレッスン · ステップ {lesson.step} / {totalSteps} · 約{lesson.minutes}分
    </p>

    <Card.Content class="flex flex-col gap-4">
      <h1 id="next-lesson-title" class="text-[29px] leading-[1.4] font-bold whitespace-pre-line">
        {lesson.title}
      </h1>
      <p class="text-[13px] opacity-85">例：{lesson.goal}</p>
    </Card.Content>

    <Button look="secondary" size="lg" class="font-semibold tracking-normal">
      学習をはじめる
    </Button>
  </Card.Root>
));
