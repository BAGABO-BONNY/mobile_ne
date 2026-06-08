import {
  getAudioPronunciations,
  getPrimaryPhoneticText,
  hasAudioPronunciation,
} from "@/services/dictionary-api";
import {
  PronunciationButton,
  PronunciationList,
} from "@/components/pronunciation-button";
import type { DictionaryEntry } from "@/types/dictionary";
import { ScrollView, Text, View } from "react-native";

export function WordDetailView({ entries }: { entries: DictionaryEntry[] }) {
  return (
    <ScrollView
      className="flex-1"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerClassName="android:pb-safe pb-10 px-5"
    >
      {entries.map((entry, entryIndex) => {
        const audioPronunciations = getAudioPronunciations(entry);
        const showAudio = hasAudioPronunciation(entry);
        const phoneticText = getPrimaryPhoneticText(entry);
        const multipleAudio = audioPronunciations.length > 1;
        const singleAudioUrl = audioPronunciations[0]?.audioUrl;

        return (
          <View key={`${entry.word}-${entryIndex}`}>
            <View className="pt-2 pb-6 border-b border-border mb-6">
              <View className="flex-row items-start justify-between gap-3">
                <View className="flex-1">
                  <View className="flex-row items-center gap-3 flex-wrap">
                    <Text className="text-[36px] font-bold text-foreground capitalize tracking-tight">
                      {entry.word}
                    </Text>
                    {showAudio && !multipleAudio && !phoneticText && singleAudioUrl ? (
                      <PronunciationButton audioUrl={singleAudioUrl} compact />
                    ) : null}
                  </View>

                  {phoneticText ? (
                    <View className="flex-row items-center gap-2 mt-1 flex-wrap">
                      <Text className="text-[18px] text-muted-foreground">
                        {phoneticText}
                      </Text>
                      {showAudio && !multipleAudio && singleAudioUrl ? (
                        <PronunciationButton audioUrl={singleAudioUrl} compact />
                      ) : null}
                    </View>
                  ) : null}
                </View>
              </View>

              {multipleAudio ? (
                <View className="mt-4 pt-3 border-t border-border">
                  <Text className="text-[13px] font-medium text-muted-foreground mb-2">
                    Pronunciations
                  </Text>
                  <PronunciationList pronunciations={audioPronunciations} />
                </View>
              ) : null}
            </View>

            {entry.origin ? (
              <View className="mb-6 pb-5 border-b border-border">
                <Text className="text-[13px] font-medium text-muted-foreground mb-1">
                  Origin
                </Text>
                <Text className="text-[15px] text-foreground leading-relaxed">
                  {entry.origin}
                </Text>
              </View>
            ) : null}

            {entry.meanings.map((meaning, meaningIndex) => (
              <View
                key={`${meaning.partOfSpeech}-${meaningIndex}`}
                className="mb-7"
              >
                <Text className="text-[15px] font-semibold text-primary capitalize mb-3">
                  {meaning.partOfSpeech}
                </Text>

                {meaning.definitions.map((definition, definitionIndex) => (
                  <View
                    key={`${definition.definition}-${definitionIndex}`}
                    className="mb-4"
                  >
                    <View className="flex-row gap-2">
                      <Text className="text-[15px] text-muted-foreground w-5">
                        {definitionIndex + 1}.
                      </Text>
                      <View className="flex-1">
                        <Text className="text-[16px] text-foreground leading-relaxed">
                          {definition.definition}
                        </Text>

                        {definition.example ? (
                          <Text className="text-[15px] text-muted-foreground mt-2 leading-relaxed">
                            “{definition.example}”
                          </Text>
                        ) : null}

                        {definition.synonyms && definition.synonyms.length > 0 ? (
                          <Text className="text-[14px] text-muted-foreground mt-2">
                            Synonyms: {definition.synonyms.join(", ")}
                          </Text>
                        ) : null}
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            ))}
          </View>
        );
      })}
    </ScrollView>
  );
}
