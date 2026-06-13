import React, { useEffect, useState } from "react";

const NotificationSettings = () => {
  const [appointmentNotifications, setAppointmentNotifications] =
    useState(true);

  const [priceDropNotifications, setPriceDropNotifications] =
    useState(true);

  const [bidNotifications, setBidNotifications] =
    useState(true);

  const [messageNotifications, setMessageNotifications] =
    useState(true);

  const [channel, setChannel] =
    useState("In-App");

  useEffect(() => {
    const savedSettings =
      localStorage.getItem("notificationSettings");

    if (savedSettings) {
      const settings = JSON.parse(savedSettings);

      setAppointmentNotifications(
        settings.appointmentNotifications
      );

      setPriceDropNotifications(
        settings.priceDropNotifications
      );

      setBidNotifications(
        settings.bidNotifications
      );

      setMessageNotifications(
        settings.messageNotifications
      );

      setChannel(settings.channel);
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem(
      "notificationSettings",
      JSON.stringify({
        appointmentNotifications,
        priceDropNotifications,
        bidNotifications,
        messageNotifications,
        channel,
      })
    );

    alert("Notification preferences saved!");
  };

  return (
    <div className="max-w-3xl mx-auto p-8 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Notification Preferences
      </h1>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">
          Notification Types
        </h2>

        <div className="space-y-4">
          <label className="flex items-center justify-between">
            <span>Appointment Confirmations</span>

            <input
              type="checkbox"
              checked={appointmentNotifications}
              onChange={(e) =>
                setAppointmentNotifications(
                  e.target.checked
                )
              }
            />
          </label>

          <label className="flex items-center justify-between">
            <span>Price Drops</span>

            <input
              type="checkbox"
              checked={priceDropNotifications}
              onChange={(e) =>
                setPriceDropNotifications(
                  e.target.checked
                )
              }
            />
          </label>

          <label className="flex items-center justify-between">
            <span>Bid Updates</span>

            <input
              type="checkbox"
              checked={bidNotifications}
              onChange={(e) =>
                setBidNotifications(
                  e.target.checked
                )
              }
            />
          </label>

          <label className="flex items-center justify-between">
            <span>New Messages</span>

            <input
              type="checkbox"
              checked={messageNotifications}
              onChange={(e) =>
                setMessageNotifications(
                  e.target.checked
                )
              }
            />
          </label>
        </div>

        <h2 className="text-xl font-semibold mt-8 mb-4">
          Preferred Channel
        </h2>

        <select
          value={channel}
          onChange={(e) =>
            setChannel(e.target.value)
          }
          className="w-full border rounded p-2"
        >
          <option>In-App</option>
          <option>Email</option>
          <option>Browser Notifications</option>
        </select>

        <button
          onClick={saveSettings}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
};

export default NotificationSettings;