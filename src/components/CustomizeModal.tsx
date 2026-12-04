import React, { useState } from 'react';
import { X, Check, Sparkles, Music, Calendar, MapPin, Type, Download, Share2 } from 'lucide-react';
import { InvitationTemplate, formatDuration } from '../utils/invitationData';
import { InvitationArtwork } from './InvitationArtwork';

interface CustomizeModalProps {
  template: InvitationTemplate | null;
  onClose: () => void;
  onSaveCustomization: (customData: {
    templateId: string;
    headerText: string;
    namesText: string;
    monogramText: string;
    dateText: string;
    venueText: string;
    musicTrack: string;
  }) => void;
}

const MUSIC_TRACKS = [
  'Royal Shehnai & Santoor Symphony',
  'Acoustic Harp & Sitar Fusion',
  'Veena & Flute Mangalam',
  'Lagniya Geet & Zanzar Beats',
  'Shreenathji Haveli Flute',
  'Festive Dhol & Bansuri',
];

export const CustomizeModal: React.FC<CustomizeModalProps> = ({
  template,
  onClose,
  onSaveCustomization,
}) => {
  if (!template) return null;

  const [headerText, setHeaderText] = useState(template.defaultHeader);
  const [namesText, setNamesText] = useState(template.defaultNames);
  const [monogramText, setMonogramText] = useState(template.defaultMonogram);
  const [dateText, setDateText] = useState(template.defaultDate);
  const [venueText, setVenueText] = useState(template.defaultVenue);
  const [musicTrack, setMusicTrack] = useState(template.musicTrack);
  const [validationError, setValidationError] = useState('');
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleApplyAndExport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namesText.trim() || !dateText.trim()) {
      setValidationError('Please enter both the Couple / Host Names and Event Date.');
      return;
    }
    setValidationError('');
    onSaveCustomization({
      templateId: template.id,
      headerText: headerText.trim(),
      namesText: namesText.trim(),
      monogramText: monogramText.trim() || 'A | K',
      dateText: dateText.trim(),
      venueText: venueText.trim(),
      musicTrack,
    });
    setExportSuccess(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
    >
      <div className="relative w-full max-w-4xl rounded-2xl bg-[#FAF7F5] border border-[#E6DAD6] shadow-2xl overflow-hidden my-auto">
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-brand-gradient text-white">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#F5D376] font-semibold">
              Live Video Invitation Studio • 1080p Full HD (9:16)
            </span>
            <h2 id="customize-modal-title" className="font-display text-2xl font-bold leading-tight">
              {template.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video customizer"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 items-stretch">
          {/* Left: Live 9:16 Vertical Video Preview */}
          <div className="md:col-span-5 flex flex-col items-center justify-center bg-[#F2ECE9] rounded-xl p-5 border border-[#E5D8D3]">
            <div className="w-56 aspect-[9/16] rounded-2xl overflow-hidden shadow-xl border-2 border-[#C9932B]/50 relative">
              <InvitationArtwork
                variant={template.artworkVariant}
                headerText={headerText}
                namesText={namesText}
                monogramText={monogramText}
                dateText={dateText}
                venueText={venueText}
                isPlaying={true}
              />
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-[#644D4E] tabular-nums">
              <span>{template.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Duration {formatDuration(template.durationSeconds)}</span>
              <span aria-hidden="true">·</span>
              <span>{template.language}</span>
            </div>
          </div>

          {/* Right: Customization Form */}
          <form onSubmit={handleApplyAndExport} className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3.5">
              <div>
                <label
                  htmlFor="custom-header-input"
                  className="block text-xs font-semibold text-[#4A2C2D] mb-1"
                >
                  Auspicious Invocation / Header Line
                </label>
                <div className="relative">
                  <Sparkles className="w-4 h-4 text-[#9B3534] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="custom-header-input"
                    type="text"
                    value={headerText}
                    onChange={(e) => {
                      setHeaderText(e.target.value);
                      setExportSuccess(false);
                    }}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DECBC7] rounded-lg focus:outline-none focus:border-[#59171B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="custom-names-input"
                    className="block text-xs font-semibold text-[#4A2C2D] mb-1"
                  >
                    Couple or Honoree Names *
                  </label>
                  <div className="relative">
                    <Type className="w-4 h-4 text-[#9B3534] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="custom-names-input"
                      type="text"
                      value={namesText}
                      onChange={(e) => {
                        setNamesText(e.target.value);
                        setExportSuccess(false);
                      }}
                      placeholder="e.g. Aarav & Kavya"
                      className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DECBC7] rounded-lg focus:outline-none focus:border-[#59171B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-monogram-input"
                    className="block text-xs font-semibold text-[#4A2C2D] mb-1"
                  >
                    Crest Initials
                  </label>
                  <input
                    id="custom-monogram-input"
                    type="text"
                    maxLength={6}
                    value={monogramText}
                    onChange={(e) => {
                      setMonogramText(e.target.value);
                      setExportSuccess(false);
                    }}
                    className="w-full px-3 py-2 text-sm text-center font-semibold bg-white border border-[#DECBC7] rounded-lg focus:outline-none focus:border-[#59171B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="custom-date-input"
                    className="block text-xs font-semibold text-[#4A2C2D] mb-1"
                  >
                    Event Date & Time *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#9B3534] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="custom-date-input"
                      type="text"
                      value={dateText}
                      onChange={(e) => {
                        setDateText(e.target.value);
                        setExportSuccess(false);
                      }}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DECBC7] rounded-lg focus:outline-none focus:border-[#59171B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-venue-input"
                    className="block text-xs font-semibold text-[#4A2C2D] mb-1"
                  >
                    Palace / Venue Location
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#9B3534] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="custom-venue-input"
                      type="text"
                      value={venueText}
                      onChange={(e) => {
                        setVenueText(e.target.value);
                        setExportSuccess(false);
                      }}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DECBC7] rounded-lg focus:outline-none focus:border-[#59171B]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-music-select"
                  className="block text-xs font-semibold text-[#4A2C2D] mb-1"
                >
                  Ceremonial Background Music
                </label>
                <div className="relative">
                  <Music className="w-4 h-4 text-[#9B3534] absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    id="custom-music-select"
                    value={musicTrack}
                    onChange={(e) => {
                      setMusicTrack(e.target.value);
                      setExportSuccess(false);
                    }}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DECBC7] rounded-lg focus:outline-none focus:border-[#59171B]"
                  >
                    {MUSIC_TRACKS.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {validationError && (
                <p className="text-xs font-medium text-[#B80F1A] bg-[#FDECEC] px-3 py-2 rounded-lg border border-[#F5C2C4]">
                  {validationError}
                </p>
              )}

              {exportSuccess && (
                <div className="flex items-center gap-2 text-xs font-medium text-[#1E6338] bg-[#EAF7EE] px-3.5 py-2.5 rounded-lg border border-[#B8E2C6]">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    Personalization applied to live template! Ready for 1080p MP4 download & WhatsApp sharing.
                  </span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#E6DAD6] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#59171B] bg-white border border-[#DECBC7] rounded-lg hover:bg-[#F5EEEC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Close Preview
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg shadow-md transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                Save & Render HD Video
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
