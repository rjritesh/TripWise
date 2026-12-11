
import { AnimatePresence, motion } from "motion/react";

const CreateTripModal = ({ isOpen, onClose, shouldReduceMotion }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172936]/50 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? {} : { opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="mb-7 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#172936]">
                  Create a New Trip
                </h2>
                <p className="mt-2 text-sm text-[#87969E]">
                  Let's plan your next adventure.
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7F8] text-[#718B9B] transition hover:bg-[#E9EEF0]"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  className="h-12 w-full rounded-xl border border-[#E5EAED] px-4 text-sm outline-none transition placeholder:text-[#AAB5BB] focus:border-[#718B9B]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                    Start Date
                  </label>
                  <input
                    type="date"
                    className="h-12 w-full rounded-xl border border-[#E5EAED] px-3 text-sm text-[#718B9B] outline-none focus:border-[#718B9B]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                    End Date
                  </label>
                  <input
                    type="date"
                    className="h-12 w-full rounded-xl border border-[#E5EAED] px-3 text-sm text-[#718B9B] outline-none focus:border-[#718B9B]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                  Number of Travellers
                </label>
                <select className="h-12 w-full rounded-xl border border-[#E5EAED] px-4 text-sm text-[#718B9B] outline-none focus:border-[#718B9B]">
                  <option value="1">1 Traveller</option>
                  <option value="2">2 Travellers</option>
                  <option value="3">3 Travellers</option>
                  <option value="4">4 Travellers</option>
                  <option value="5">5+ Travellers</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#263D4E]">
                  Trip Description{" "}
                  <span className="font-normal text-[#AAB5BB]">
                    (Optional)
                  </span>
                </label>
                <textarea
                  rows="3"
                  placeholder="What's the plan for this trip?"
                  className="w-full resize-none rounded-xl border border-[#E5EAED] p-4 text-sm outline-none placeholder:text-[#AAB5BB] focus:border-[#718B9B]"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-12 rounded-xl border border-[#E5EAED] px-6 text-xs font-bold text-[#718B9B] transition hover:bg-[#F5F7F8]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="h-12 rounded-xl bg-[#263D4E] px-7 text-xs font-bold text-white shadow-lg shadow-[#263D4E]/15 transition hover:bg-[#172936]"
                >
                  Create Trip
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CreateTripModal;
