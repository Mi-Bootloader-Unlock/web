                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: instant exploits may cause errors like this.
                    </div>
                  </div>

                  <div className="rounded-xl border border-green-500/40 bg-green-500/5 p-3">
                    <div className="mb-2 inline-block px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                      Official method
                    </div>
                    <img
                      src={unlockSuccess}
                      alt="Example of a successful unlock using the official Xiaomi method"
                      className="w-full max-h-96 object-contain rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: unlocked successfully with the official method.
                    </div>
                  </div>
                </div>
              )}
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}