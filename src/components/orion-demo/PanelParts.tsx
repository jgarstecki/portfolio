/* Generated from Figma (ORION – Logowanie, student panel 2239:22383 / 2239:23051). Static markup; OrionLiveDemo animates around it. */
import type { ReactNode } from "react";
import a_163ee from "./assets/163ee.svg";
import a_349e3 from "./assets/349e3.svg";
import a_39aeb from "./assets/39aeb.svg";
import a_99e72 from "./assets/student-photo.webp";
import a_b67c3 from "./assets/b67c3.svg";
import a_b989a from "./assets/b989a.svg";

function Card({ className, children }: { className?: string; children?: ReactNode; state?: string }) {
  return (
    <div className={className}>
      <div className="relative flex w-full">{children}</div>
    </div>
  );
}

export function PanelHeader({ past = false }: { past?: boolean }) {
  return (
    <>
      <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full">
        <div className="relative rounded-[var(--rounded-md,6px)] shadow-[0px_6px_16px_-4px_rgba(79,70,229,0.35)] shrink-0 size-[56px]" data-name="Avatar">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[var(--rounded-md,6px)]">
            <div className="absolute bg-[var(--violet\/100,#ede9fe)] inset-0 rounded-[var(--rounded-md,6px)]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[var(--rounded-md,6px)] size-full" src={a_99e72} />
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--xs,8px)] items-start min-w-px relative">
          <div className="content-stretch flex flex-col gap-[var(--3xs,2px)] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
              <p className="[word-break:break-word] font-[family-name:var(--heading-2\/font-family,'Geist:SemiBold')] font-semibold leading-[var(--heading-2\/line-height,30px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--heading-2\/font-size,30px)] tracking-[var(--heading-2\/letter-spacing,-1px)] whitespace-nowrap">
                Kowalski Jan Krzysztof
              </p>
              <div className="content-stretch flex items-start relative shrink-0" data-name="Badge_sentiment">
                <div className={`${past ? "bg-[#f4f4f5]" : "bg-[#d1fae5]"} content-stretch flex gap-[4px] items-end justify-center px-[var(--xs,8px)] py-[var(--3xs,2px)] relative rounded-[var(--rounded-lg,8px)] shrink-0 transition-colors duration-300`} data-name="Badge">
                  <div className={`flex flex-col justify-center whitespace-nowrap text-center text-[12px] font-normal leading-[0] ${past ? "text-[#334155]" : "text-[#047857]"}`}>
                    <p className="leading-[var(--paragraph\/mini\/line-height,16px)]">{past ? "Nieaktywny" : "Aktywny"}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-start flex flex-wrap gap-[var(--2xs,0px_4px)] items-start relative shrink-0 w-full">
              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/muted-foreground,#737373)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                {past ? "076 (URS)" : "001 (POL)"}
              </p>
              <div className="content-stretch flex gap-[var(--xs,8px)] h-[20px] items-start justify-center px-[var(--3xs,2px)] relative shrink-0 w-[4px]" data-name="Separator">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[var(--general\/muted-foreground,#737373)] left-1/2 rounded-[var(--radius-infinite,9999px)] size-[2px] top-1/2" data-name="Separator / Vertical" />
              </div>
              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/muted-foreground,#737373)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                {past ? "SP Ursa" : "SP Polaris"}
              </p>
              <div className="content-stretch flex gap-[var(--xs,8px)] h-[20px] items-start justify-center px-[var(--3xs,2px)] relative shrink-0 w-[4px]" data-name="Separator">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[var(--general\/muted-foreground,#737373)] left-1/2 rounded-[var(--radius-infinite,9999px)] size-[2px] top-1/2" data-name="Separator / Vertical" />
              </div>
              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/muted-foreground,#737373)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                {past ? "2B" : "3A"}
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0 w-full">
            <div className="bg-[var(--card\/card,white)] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex gap-[var(--2xs,4px)] items-center justify-center px-[var(--xs,8px)] py-[var(--3xs,2px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Badge">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal justify-center leading-[0] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/mini\/font-size,12px)] text-center tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                <p className="leading-[var(--paragraph\/mini\/line-height,16px)]">KS</p>
              </div>
            </div>
            <div className="bg-[var(--card\/card,white)] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex gap-[var(--2xs,4px)] items-center justify-center px-[var(--xs,8px)] py-[var(--3xs,2px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Badge">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal justify-center leading-[0] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/mini\/font-size,12px)] text-center tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                <p className="leading-[var(--paragraph\/mini\/line-height,16px)]">ZE</p>
              </div>
            </div>
            <div className="bg-[var(--card\/card,white)] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex gap-[var(--2xs,4px)] items-center justify-center px-[var(--xs,8px)] py-[var(--3xs,2px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Badge">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal justify-center leading-[0] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/mini\/font-size,12px)] text-center tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                <p className="leading-[var(--paragraph\/mini\/line-height,16px)]">WEE</p>
              </div>
            </div>
            <div className="bg-[var(--card\/card,white)] content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0">
              <div className="bg-[var(--unofficial\/outline,rgba(255,255,255,0.1))] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex gap-[var(--2xs,4px)] items-center justify-center px-[var(--xs,8px)] py-[var(--3xs,2px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Badge">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal justify-center leading-[0] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/mini\/font-size,12px)] text-center tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                  <p className="leading-[var(--paragraph\/mini\/line-height,16px)]">DOST</p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--card\/card,white)] content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0">
              <div className="bg-[var(--unofficial\/outline,rgba(255,255,255,0.1))] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex gap-[var(--2xs,4px)] items-center justify-center px-[var(--xs,8px)] py-[var(--3xs,2px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Badge">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal justify-center leading-[0] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/mini\/font-size,12px)] text-center tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                  <p className="leading-[var(--paragraph\/mini\/line-height,16px)]">KOOP</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center relative shrink-0">
          <div className="bg-[var(--unofficial\/ghost,rgba(255,255,255,0))] content-stretch flex items-center justify-center min-h-[32px] min-w-[32px] overflow-clip p-[var(--xs,8px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Icon Button">
            <div className="relative shrink-0 size-[16px]" data-name="Icon / ellipsis-vertical">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={a_39aeb} />
            </div>
          </div>
          <div className="bg-[var(--unofficial\/ghost,rgba(255,255,255,0))] content-stretch flex items-center justify-center min-h-[32px] min-w-[32px] overflow-clip p-[var(--xs,8px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Icon Button">
            <div className="relative shrink-0 size-[16px]" data-name="Icon / x">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={a_163ee} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function DaneSegment() {
  return (
    <>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="bg-[var(--general\/accent,#f5f5f5)] content-stretch flex h-[40px] items-center p-[var(--2xs,4px)] relative rounded-[var(--rounded-xl,12px)] shrink-0" data-name="Tabs">
            <div className="bg-[var(--general\/background,white)] content-stretch drop-shadow-[var(--sm\/shadow-1\/x,0px)_var(--sm\/shadow-1\/y,1px)_calc(var(--sm\/shadow-1\/blur,3px)/2)_var(--sm\/color,rgba(0,0,0,0.1)),var(--sm\/shadow-2\/x2,0px)_var(--sm\/shadow-2\/y,1px)_calc(var(--sm\/shadow-2\/blur,2px)/2)_var(--sm\/color,rgba(0,0,0,0.1))] flex gap-[var(--xs,8px)] items-center justify-center min-h-[32px] min-w-[32px] px-[10px] py-[5.5px] relative rounded-[var(--radius,10px)] shrink-0" data-name="Tab">
              <div className="relative shrink-0 size-[20px]" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={a_b67c3} />
              </div>
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium justify-center leading-[0] relative shrink-0 text-[color:var(--violet\/700,#6d28d9)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                <p className="leading-[var(--paragraph\/small\/line-height,20px)]">Dane ucznia</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--xs,8px)] items-center justify-center min-h-[32px] min-w-[32px] px-[10px] py-[5.5px] relative rounded-[var(--radius,10px)] shrink-0" data-name="Tab">
              <div className="relative shrink-0 size-[20px]" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={a_b989a} />
              </div>
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium justify-center leading-[0] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                <p className="leading-[var(--paragraph\/small\/line-height,20px)]">Rodzice</p>
              </div>
            </div>
            <div className="bg-[var(--general\/accent,#f5f5f5)] content-stretch flex gap-[var(--xs,8px)] items-center justify-center min-h-[32px] min-w-[32px] opacity-50 px-[10px] py-[5.5px] relative rounded-[var(--radius,10px)] shrink-0" data-name="Tab">
              <div className="relative shrink-0 size-[20px]" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={a_349e3} />
              </div>
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium justify-center leading-[0] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                <p className="leading-[var(--paragraph\/small\/line-height,20px)]">eLegitymacja</p>
              </div>
            </div>
          </div>
        </div>
    </>
  );
}

export function DaneCards() {
  return (
    <>
        <div className="content-stretch flex flex-col gap-[var(--md,16px)] items-center relative shrink-0 w-full">
          <Card className="bg-[var(--card\/card,white)] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex flex-col gap-[var(--xs,8px)] items-start overflow-clip p-[var(--md,16px)] relative rounded-[var(--rounded-lg,8px)] shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_var(--xs\/blur,2px)_var(--xs\/spread,0px)_var(--xs\/color,rgba(0,0,0,0.05))] shrink-0 w-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--md,16px)] items-start min-w-px relative">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--heading-4\/font-family,'Geist:SemiBold')] font-semibold leading-[var(--heading-4\/line-height,24px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--heading-4\/font-size,20px)] tracking-[var(--heading-4\/letter-spacing,0px)] whitespace-nowrap">
                  Dane dziecka
                </p>
                <div className="bg-[var(--general\/secondary,#f5f5f5)] content-stretch flex gap-[var(--hacks-to-fit-scale\/6,6px)] items-center justify-center min-h-[32px] px-[var(--sm,12px)] py-[var(--hacks-to-fit-scale\/6,6px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Button">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium justify-center leading-[0] relative shrink-0 text-[color:var(--general\/secondary-foreground,#171717)] text-[length:var(--paragraph\/small\/font-size,14px)] text-center tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                    <p className="leading-[var(--paragraph\/small\/line-height,20px)]">Edytuj</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--xs,8px)] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/large\/line-height,27px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/large\/font-size,18px)] tracking-[var(--paragraph\/large\/letter-spacing,0px)] whitespace-nowrap">
                  Dane osobowe
                </p>
                <div className="gap-x-[20px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[___38px_38px_38px] relative shrink-0 w-full">
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Imię (imiona)
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Jan Krzysztof
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Data urodzenia
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              14.03.2017
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nazwisko
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Kowalski
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        PESEL
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              17231412350
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Miejsce urodzenia
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Warszawa
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--xs,8px)] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/large\/line-height,27px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/large\/font-size,18px)] tracking-[var(--paragraph\/large\/letter-spacing,0px)] whitespace-nowrap">{`Adres zameldowania `}</p>
                <div className="gap-x-[20px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[___38px_38px_38px] relative shrink-0 w-full">
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Województwo
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Mazowieckie
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Kod pocztowy
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              01-165
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Gmina/powiat
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Warszawa
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Miejscowość
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Warszawa
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Ulica
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Żabia
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nr domu/nr mieszkania
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              2
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--xs,8px)] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/large\/line-height,27px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/large\/font-size,18px)] tracking-[var(--paragraph\/large\/letter-spacing,0px)] whitespace-nowrap">
                  Adres zamieszkania
                </p>
                <div className="content-stretch flex flex-col gap-[var(--md,16px)] items-start relative shrink-0 w-full">
                  <div className="gap-x-[20px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[___38px_38px_38px] relative shrink-0 w-full">
                    <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                      <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                        <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                          Województwo
                        </p>
                      </div>
                      <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                        <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                          <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                            <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                                Mazowieckie
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                      <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                        <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                          Kod pocztowy
                        </p>
                      </div>
                      <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                        <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                          <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                            <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                                01-165
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                      <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                        <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                          Gmina/powiat
                        </p>
                      </div>
                      <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                        <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                          <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                            <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                                Warszawa
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                      <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                        <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                          Miejscowość
                        </p>
                      </div>
                      <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                        <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                          <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                            <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                                Warszawa
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                      <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                        <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                          Ulica
                        </p>
                      </div>
                      <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                        <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                          <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                            <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                                Żabia
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                      <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                        <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                          Nr domu/nr mieszkania
                        </p>
                      </div>
                      <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                        <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                          <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                            <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                              <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                                2
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <Card className="bg-[var(--card\/card,white)] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex flex-col gap-[var(--xs,8px)] items-start overflow-clip p-[var(--md,16px)] relative rounded-[var(--rounded-lg,8px)] shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_var(--xs\/blur,2px)_var(--xs\/spread,0px)_var(--xs\/color,rgba(0,0,0,0.05))] shrink-0 w-[652px]">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--md,16px)] items-start min-w-px relative">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--heading-4\/font-family,'Geist:SemiBold')] font-semibold leading-[var(--heading-4\/line-height,24px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--heading-4\/font-size,20px)] tracking-[var(--heading-4\/letter-spacing,0px)] whitespace-nowrap">
                  Dane ojca
                </p>
                <div className="bg-[var(--general\/secondary,#f5f5f5)] content-stretch flex gap-[var(--hacks-to-fit-scale\/6,6px)] items-center justify-center min-h-[32px] px-[var(--sm,12px)] py-[var(--hacks-to-fit-scale\/6,6px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Button">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium justify-center leading-[0] relative shrink-0 text-[color:var(--general\/secondary-foreground,#171717)] text-[length:var(--paragraph\/small\/font-size,14px)] text-center tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                    <p className="leading-[var(--paragraph\/small\/line-height,20px)]">Edytuj</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--xs,8px)] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/large\/line-height,27px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/large\/font-size,18px)] tracking-[var(--paragraph\/large\/letter-spacing,0px)] whitespace-nowrap">
                  Dane osobowe
                </p>
                <div className="gap-x-[20px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[___38px_38px_38px] relative shrink-0 w-full">
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Imię
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Walery
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nr telefonu
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              +48 123 456 789
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nazwisko
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Kowalski
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        PESEL
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              86061712347
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Adres e-mail
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              walery.kowalski@example.com
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--xs,8px)] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/large\/line-height,27px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/large\/font-size,18px)] tracking-[var(--paragraph\/large\/letter-spacing,0px)] whitespace-nowrap">
                  Dane adresowe
                </p>
                <div className="gap-x-[20px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[___38px_38px_38px] relative shrink-0 w-full">
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Województwo
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Mazowieckie
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Kod pocztowy
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              01-165
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Gmina/powiat
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Warszawa
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Miejscowość
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Warszawa
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Ulica
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Żabia
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nr domu/nr mieszkania
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              2
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <Card className="bg-[var(--card\/card,white)] border border-[var(--general\/border,#e5e5e5)] border-solid content-stretch flex flex-col gap-[var(--xs,8px)] items-start overflow-clip p-[var(--md,16px)] relative rounded-[var(--rounded-lg,8px)] shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_var(--xs\/blur,2px)_var(--xs\/spread,0px)_var(--xs\/color,rgba(0,0,0,0.05))] shrink-0 w-[652px]">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--md,16px)] items-start min-w-px relative">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--heading-4\/font-family,'Geist:SemiBold')] font-semibold leading-[var(--heading-4\/line-height,24px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--heading-4\/font-size,20px)] tracking-[var(--heading-4\/letter-spacing,0px)] whitespace-nowrap">
                  Dane matki
                </p>
                <div className="bg-[var(--general\/secondary,#f5f5f5)] content-stretch flex gap-[var(--hacks-to-fit-scale\/6,6px)] items-center justify-center min-h-[32px] px-[var(--sm,12px)] py-[var(--hacks-to-fit-scale\/6,6px)] relative rounded-[var(--rounded-lg,8px)] shrink-0" data-name="Button">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium justify-center leading-[0] relative shrink-0 text-[color:var(--general\/secondary-foreground,#171717)] text-[length:var(--paragraph\/small\/font-size,14px)] text-center tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                    <p className="leading-[var(--paragraph\/small\/line-height,20px)]">Edytuj</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--xs,8px)] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/large\/line-height,27px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/large\/font-size,18px)] tracking-[var(--paragraph\/large\/letter-spacing,0px)] whitespace-nowrap">
                  Dane osobowe
                </p>
                <div className="gap-x-[20px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[___38px_38px_38px] relative shrink-0 w-full">
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Imię
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Waleria
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nr telefonu
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              +48 123 456 788
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nazwisko
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Kowalska
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        PESEL
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              88110212383
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Adres e-mail
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              waleria.kowalska@example.com
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--xs,8px)] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/large\/line-height,27px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/large\/font-size,18px)] tracking-[var(--paragraph\/large\/letter-spacing,0px)] whitespace-nowrap">
                  Dane adresowe
                </p>
                <div className="gap-x-[20px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[___38px_38px_38px] relative shrink-0 w-full">
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Województwo
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Mazowieckie
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Kod pocztowy
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              01-165
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Gmina/powiat
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Warszawa
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Miejscowość
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Warszawa
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Ulica
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              Żabia
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 content-stretch flex flex-col gap-[var(--3xs,2px)] items-start justify-self-stretch relative row-3 self-stretch shrink-0" data-name="Vertical Field">
                    <div className="content-stretch flex gap-[var(--3xs,2px)] items-center relative shrink-0" data-name="Label">
                      <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Medium')] font-medium leading-[var(--paragraph\/mini\/line-height,16px)] relative shrink-0 text-[#73717c] text-[length:var(--paragraph\/mini\/font-size,12px)] tracking-[var(--paragraph\/mini\/letter-spacing,0px)] whitespace-nowrap">
                        Nr domu/nr mieszkania
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[var(--xs\/x,0px)_var(--xs\/y,1px)_calc(var(--xs\/blur,2px)/2)_var(--xs\/color,rgba(0,0,0,0.05))] flex gap-[var(--xs,8px)] items-center overflow-clip relative rounded-[var(--rounded-lg,8px)] shrink-0 w-full" data-name="Input">
                      <div className="content-stretch flex gap-[var(--2xs,4px)] items-center relative shrink-0" data-name="AL">
                        <div className="content-stretch flex flex-col gap-[var(--2,8px)] items-start relative shrink-0" data-name="AL">
                          <div className="content-stretch flex gap-px items-center overflow-clip relative shrink-0" data-name="AL">
                            <p className="[word-break:break-word] font-[family-name:var(--font-definitions\/font-family-body,'Geist:Regular')] font-normal leading-[var(--paragraph\/small\/line-height,20px)] relative shrink-0 text-[color:var(--general\/foreground,#0a0a0a)] text-[length:var(--paragraph\/small\/font-size,14px)] tracking-[var(--paragraph\/small\/letter-spacing,0px)] whitespace-nowrap">
                              2
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
    </>
  );
}
