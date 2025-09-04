<script setup lang="ts">
import {Button} from "~/components/ui/button";
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from "~/components/ui/dialog";
import {Textarea} from "~/components/ui/textarea";

const suggestions = [
  { text: "Film of serie afspelen op TV" },
  { text: "Muziek afspelen op TV" }
]

const question = ref("")
const loading = ref(false)
const response = ref("")

const handleSubmit = async () => {
  try {
    loading.value = true

    response.value = await $fetch("/api/generate-tutorial", {
      method: "POST",
      body: {
        question: question.value
      }
    })
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex flex-col h-svh bg-muted">
    <div class="container flex-1">
      <div class="grid place-items-center h-full">
        <div>
          <h1 class="text-lg font-semibold text-center mb-2">Hallo Marjolein! 👋</h1>
          <h1 class="text-3xl font-semibold text-center">Waar kan ik je vandaag mee helpen?</h1>
        </div>
      </div>
    </div>
    <div class="bg-background border-t py-6">
      <div class="container">
        <ul class="space-y-3 overflow-y-scroll max-h-80">
          <li v-for="suggestion in suggestions">
            <Button variant="secondary" size="lg" class="w-full">
              {{ suggestion.text }}
            </Button>
          </li>
          <li>
            <Dialog>
              <DialogTrigger as-child>
                <Button variant="outline" size="lg" class="w-full">
                  Ik heb een andere vraag
                </Button>
              </DialogTrigger>
              <DialogContent class="min-h-[95svh]">
                <DialogHeader>
                  <DialogTitle>Andere vraag stellen</DialogTitle>
                </DialogHeader>
                <div class="flex flex-col">
                  <div class="flex-1">
                    <span v-if="loading">Loading</span>
                    {{ response }}
                  </div>
                  <form @submit.prevent="handleSubmit" class="space-y-4">
                    <Textarea v-model="question" placeholder="Wat wil je weten?" class="min-h-24"/>
                    <Button type="submit" size="lg" class="w-full">Vraag stellen</Button>
                  </form>
                </div>
              </DialogContent>
            </Dialog>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>