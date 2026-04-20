const { SlashCommandBuilder, MessageFlags, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('ping').setDescription('Replies with Pong!').addChannelOption((option) =>
        option
            .setName('channel')
            .setDescription('The channel to get posts from')
            .setRequired(true)
            // Ensure the user can only select a TextChannel for output
            .addChannelTypes(ChannelType.GuildText),

    ),
    async execute(interaction) {
        const channel = interaction.options.getChannel('channel');

        channel.messages.fetch({ limit: 10, cache: false })
            .then(messages => 

                messages.forEach(msg => {
                    console.log(msg.embeds)
                })

            )
            
            
            
            .catch(console.error);

        await interaction.reply({ content: 'Pong!', flags: MessageFlags.Ephemeral });
    },


};


