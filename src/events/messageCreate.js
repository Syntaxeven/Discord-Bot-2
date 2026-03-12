const { EmbedBuilder } = require("discord.js");
const config = require("../config");

module.exports = async (message, client) => {

  if (message.author.bot) return;
  if (message.channel.id !== config.suggestionChannel) return;

  const suggestion = message.content;

  await message.delete();

  const embed = new EmbedBuilder()
    .setColor("#2b2d31")
    .setAuthor({
      name: message.author.tag,
      iconURL: message.author.displayAvatarURL({ dynamic: true })
    })
    .setDescription(`**Suggestion:**\n${suggestion}`)
    .setThumbnail(message.author.displayAvatarURL({ dynamic: true }))
    .setFooter({
      text: `User ID: ${message.author.id}`
    })
    .setTimestamp();

  const msg = await message.channel.send({ embeds: [embed] });

  await msg.react("✅");
  await msg.react("❌");
};